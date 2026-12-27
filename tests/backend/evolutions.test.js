import { describe, expect, it } from 'vitest';
import { EMAIL_TEMPLATES } from '../../src/backend/index.js';
import { directClient, loggedIn, placeOrder } from './harness.js';

const emails = async (client) => (await client.request('GET', '/me/emails')).body.items;
const templates = async (client) => (await emails(client)).map((email) => email.template);
const setStatus = (admin, id, status) =>
  admin.request('PATCH', `/admin/orders/${id}/status`, { status });

describe('API-MAIL simulated e-mails', () => {
  it('API-MAIL-01 follows an order from confirmation to refund', async () => {
    const client = await loggedIn();
    const admin = await loggedIn('admin_user', 'admin123', client.deps);
    expect(await emails(client)).toEqual([]);
    const order = (await placeOrder(client)).body;
    expect(await emails(client)).toEqual([
      {
        id: 'MAIL-000001',
        to: 'standard.user@example.test',
        template: 'orderConfirmed',
        data: { orderId: order.id, total: order.totals.total },
        date: '2026-10-12T08:00:00.000Z',
      },
    ]);
    await placeOrder(client);
    expect(await templates(client)).toEqual(['orderConfirmed']);
    await setStatus(admin, order.id, 'Shipped');
    await setStatus(admin, order.id, 'Delivered');
    await client.request('POST', '/returns', {
      orderId: order.id,
      lines: [{ productId: 1, qty: 1 }],
    });
    await setStatus(admin, order.id, 'Refunded');
    const [refunded, requested] = await emails(client);
    expect(refunded.data.amount).toBe(requested.data.amount);
    expect(await templates(client)).toEqual([
      'orderRefunded',
      'returnRequested',
      'orderDelivered',
      'orderShipped',
      'orderConfirmed',
    ]);
    expect(await emails(admin)).toEqual([]);
    expect((await directClient(client.deps).request('GET', '/me/emails')).status).toBe(401);
  });
  it('API-MAIL-02 one e-mail when a product is back in stock, one per cancelled order', async () => {
    const client = await loggedIn();
    const admin = await loggedIn('admin_user', 'admin123', client.deps);
    await client.request('POST', '/products/9/stock-alerts', { consent: true });
    await client.deps.store.put('stockAlerts', {
      id: 'ALERT-GONE',
      userId: 'gone_user',
      productId: 9,
      notified: false,
      date: '2026-10-01T00:00:00.000Z',
    });
    for (const stock of [5, 0, 5]) await admin.request('PATCH', '/admin/products/9', { stock });
    expect(await emails(client)).toMatchObject([
      { template: 'backInStock', data: { productId: 9 } },
    ]);
    const order = (await placeOrder(client)).body;
    await client.request('POST', `/orders/${order.id}/cancel`);
    expect(await templates(client)).toEqual(['orderCancelled', 'orderConfirmed', 'backInStock']);
    expect(EMAIL_TEMPLATES).toContain('backInStock');
  });
  it('API-MAIL-03 welcome and newsletter, then exported, erased or purged with the account', async () => {
    const client = await loggedIn('admin_user', 'admin123');
    const zoe = directClient(client.deps);
    await zoe.request('POST', '/auth/register', {
      firstName: 'Zoe',
      lastName: 'Test',
      email: 'zoe@example.com',
      username: 'zoe',
      password: 'secret123',
      confirm: 'secret123',
      terms: true,
    });
    for (const newsletter of [true, true, false])
      await zoe.request('PUT', '/me/consents', { newsletter });
    expect(await templates(zoe)).toEqual(['newsletterConfirmed', 'welcome']);
    expect((await zoe.request('GET', '/me/export')).body.emails).toHaveLength(2);
    const order = (await placeOrder(zoe)).body;
    await zoe.request('DELETE', '/me', { password: 'secret123' });
    expect(await client.deps.store.list('emails')).toEqual([]);
    expect((await setStatus(client, order.id, 'Shipped')).status).toBe(200);
    expect(await client.deps.store.list('emails')).toEqual([]);

    await placeOrder(client);
    await client.request('POST', '/demo/clock', { now: '2027-10-12T10:00:00+02:00' });
    await client.request('POST', '/auth/login', { username: 'admin_user', password: 'admin123' });
    const purge = () => client.request('POST', '/admin/privacy/purge');
    expect((await purge()).body.emailsDeleted).toBe(1);
    expect((await purge()).body.emailsDeleted).toBe(0);
  });
  it('API-MAIL-04 e-mails never shift the predictable order numbers', async () => {
    const client = await loggedIn();
    await client.request('POST', '/demo/ids', { seed: 42 });
    expect((await placeOrder(client, undefined, {}, 'mail-key-01')).body.id).toBe('ORD-16-000002');
    expect((await placeOrder(client, undefined, {}, 'mail-key-02')).body.id).toBe('ORD-16-000004');
  });
});

describe('API-PWD password change', () => {
  const change = (client, currentPassword, newPassword, confirmPassword = newPassword) =>
    client.request('PUT', '/me/password', { currentPassword, newPassword, confirmPassword });
  const signIn = async (deps, password) =>
    (
      await directClient(deps).request('POST', '/auth/login', {
        username: 'standard_user',
        password,
      })
    ).status;

  it('API-PWD-01 replaces the password and closes the other sessions only', async () => {
    const client = await loggedIn();
    const phone = await loggedIn('standard_user', 'demo123', client.deps);
    const other = await loggedIn('premium_user', 'demo123', client.deps);
    expect((await change(client, 'demo123', 'nouveau2026')).status).toBe(204);
    expect((await client.request('GET', '/me/profile')).status).toBe(200);
    expect((await phone.request('GET', '/me/profile')).status).toBe(401);
    expect((await other.request('GET', '/me/profile')).status).toBe(200);
    expect(await signIn(client.deps, 'demo123')).toBe(401);
    expect(await signIn(client.deps, 'nouveau2026')).toBe(200);
    expect(await templates(client)).toEqual(['passwordChanged']);
  });
  it('API-PWD-02 validates the new password and locks after 5 wrong current ones', async () => {
    const client = await loggedIn();
    const paths = async (...args) =>
      (await change(client, ...args)).body.errors.map((error) => error.path);
    expect(await paths('demo123', 'court1')).toEqual(['newPassword']);
    expect(await paths('demo123', 'nouveau2026', 'autre2026')).toEqual(['confirmPassword']);
    expect(await paths('nouveau2026', 'nouveau2026')).toEqual(['newPassword']);
    for (const remainingAttempts of [4, 3, 2, 1, 0])
      expect((await change(client, 'faux', 'nouveau2026')).body).toMatchObject({
        code: 'INVALID_CREDENTIALS',
        details: { remainingAttempts },
      });
    expect((await change(client, 'demo123', 'nouveau2026')).body.code).toBe(
      'ACCOUNT_TEMPORARILY_LOCKED',
    );
    expect(await signIn(client.deps, 'demo123')).toBe(423);
  });
});

describe('API-REV my review', () => {
  it('API-REV-01 edits and deletes only my own review', async () => {
    const client = await loggedIn();
    const other = await loggedIn('premium_user', 'demo123', client.deps);
    const mine = '/products/18/reviews/mine';
    expect((await client.request('PUT', mine, { rating: 5, comment: 'Bien' })).body.code).toBe(
      'REVIEW_NOT_FOUND',
    );
    await client.request('POST', '/products/18/reviews', { rating: 1, comment: 'Décevant' });
    await other.request('POST', '/products/18/reviews', { rating: 3, comment: 'Correct' });
    await client.request('POST', '/demo/clock', { now: '2026-10-13T10:00:00+02:00' });
    await client.request('POST', '/auth/login', { username: 'standard_user', password: 'demo123' });
    const updated = await client.request('PUT', mine, { rating: 5, comment: 'Très bien' });
    expect(updated.body).toMatchObject({ rating: 5, comment: 'Très bien', date: '2026-10-13' });
    const detail = async (who) => (await who.request('GET', '/products/18')).body;
    const seen = await detail(client);
    expect(seen.product).toMatchObject({ rating: 4, reviewCount: 2 });
    expect(seen.reviews.map(({ author, mine: own }) => [author, own])).toEqual([
      ['standard_user', true],
      ['premium_user', false],
    ]);
    const visitor = await detail(directClient(client.deps));
    expect(visitor.reviews.every((review) => review.mine === false)).toBe(true);

    expect((await client.request('DELETE', mine)).status).toBe(204);
    expect((await client.request('DELETE', mine)).status).toBe(404);
    expect((await detail(client)).reviews.map((review) => review.author)).toEqual(['premium_user']);
    const again = { rating: 4, comment: 'Nouvel avis' };
    expect((await client.request('POST', '/products/18/reviews', again)).status).toBe(201);
    expect((await client.request('PUT', mine, { rating: 6, comment: '' })).status).toBe(400);
  });
});
