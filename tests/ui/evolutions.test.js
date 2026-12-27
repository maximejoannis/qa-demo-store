import { describe, expect, it } from 'vitest';
import { hasKey, t } from '../../src/i18n/index.js';
import { EMAIL_TEMPLATES } from '../../src/backend/index.js';
import { EXERCISES, LEVELS } from '../../src/ui/exercises.js';
import { startApp } from './harness.js';

const order = async (h, id) => {
  await h.api.post('/demo/reset', { scenario: 'order-history' });
  await h.login();
  await h.go(`#/orders/${id}`);
};
const patchProduct = async (h, id, change) =>
  h.store.put('products', { ...(await h.store.get('products', String(id))), ...change });

describe('WEB-REORDER order again', () => {
  it('WEB-REORDER-01 adds the articles to the current cart at the price of the day', async () => {
    const h = await startApp();
    await h.go('#/products/1');
    await h.submit('[data-form="detailCart"]');
    await order(h, 'ORD-HIST-0003');
    await patchProduct(h, 17, { price: 3000, oldPrice: null, promoStart: null, promoEnd: null });
    await h.click('order-reorder');
    expect(h.$('view').dataset.view).toBe('cart');
    expect(h.message()).toBe('Articles ajoutés au panier, au prix du jour.');
    expect(h.$('cart-qty-1').value).toBe('2');
    expect(h.$('cart-qty-17').value).toBe('2');
    expect(h.text('cart-item-17')).toContain('30,00 €');
  });
  it('WEB-REORDER-02 names the articles that are missing or reduced', async () => {
    const h = await startApp();
    await order(h, 'ORD-HIST-0003');
    const [book, headset] = await Promise.all(
      ['17', '1'].map(async (id) => (await h.store.get('products', id)).name),
    );
    await patchProduct(h, 17, { stock: 1 });
    await patchProduct(h, 1, { active: false });
    await h.click('order-reorder');
    expect(h.message()).toContain(`Non ajouté : ${headset}`);
    expect(h.message()).toContain(`Quantité réduite : ${book}.`);
    expect(h.text('cart-badge')).toBe('1');

    await h.go('#/orders/ORD-HIST-0003');
    await h.click('order-reorder');
    expect(h.$('view').dataset.view).toBe('orders');
    expect(h.message()).toMatch(/^Non ajouté/);
    expect(h.text('cart-badge')).toBe('1');

    h.api.injection.fail = { products: 503 };
    await h.click('order-reorder');
    expect(h.message()).not.toMatch(/^Non ajouté/);
    expect(h.text('cart-badge')).toBe('1');
  });
});

describe('WEB-PWD password form', () => {
  it('WEB-PWD-01 changes the password from the profile', async () => {
    const h = await startApp();
    await h.login();
    await h.go('#/profile');
    const send = async (current, next, confirm = next) => {
      h.fill('[data-testid="password-current"]', current);
      h.fill('[data-testid="password-new"]', next);
      h.fill('[data-testid="password-confirm"]', confirm);
      await h.submit('[data-form="password"]');
    };
    await send('demo123', 'demo123');
    expect(h.message()).toContain('Nouveau mot de passe : 8 caractères minimum');
    expect(h.$('password-new').getAttribute('aria-invalid')).toBe('true');
    await send('nouveau2026', 'nouveau2026');
    expect(h.message()).toContain("différent de l'actuel");
    await send('faux', 'nouveau2026');
    expect(h.message()).toContain('mot de passe incorrect');
    await send('demo123', 'nouveau2026');
    expect(h.message()).toBe('Mot de passe modifié.');
    expect(h.$('password-current').value).toBe('');
    await h.click('logout');
    await h.login('standard_user', 'nouveau2026');
    expect(h.message()).toContain('Bienvenue');
  });
});

describe('WEB-REVIEW my review', () => {
  it('WEB-REVIEW-01 edits, cancels and deletes my review', async () => {
    const h = await startApp();
    await h.login();
    await h.go('#/products/18');
    h.fill('#comment', 'Décevant');
    await h.submit('[data-form="review"]');
    expect(h.maybe('review-form')).not.toBeNull();
    await h.click('review-edit');
    expect(h.$('review-edit-form').querySelector('textarea').value).toBe('Décevant');
    await h.click('review-edit-cancel');
    expect(h.maybe('review-edit-form')).toBeNull();
    await h.click('review-edit');
    h.fill('#edit-comment', 'ab');
    await h.submit('[data-form="reviewEdit"]');
    expect(h.message()).toContain('Commentaire : 3 à 500 caractères.');
    expect(document.activeElement.id).toBe('edit-comment');
    expect(h.root.querySelector('#comment').hasAttribute('aria-invalid')).toBe(false);
    h.fill('#edit-comment', 'Finalement très bien');
    h.fill('#edit-rating', '5');
    await h.submit('[data-form="reviewEdit"]');
    expect(h.message()).toBe('Avis modifié.');
    expect(h.text('review-0')).toContain('★ 5');
    expect(h.text('review-0')).toContain('Finalement très bien');
    await h.click('review-delete');
    expect(h.message()).toBe('Avis supprimé.');
    expect(h.maybe('review-0')).toBeNull();
  });
  it('WEB-REVIEW-02 shows no action on the review of someone else', async () => {
    const h = await startApp();
    await h.login('premium_user');
    await h.go('#/products/18');
    h.fill('#comment', 'Correct');
    await h.submit('[data-form="review"]');
    await h.login();
    await h.go('#/products/18');
    expect(h.text('review-0')).toContain('Correct');
    expect(h.maybe('review-edit')).toBeNull();
    expect(h.maybe('review-delete')).toBeNull();
  });
});

describe('WEB-MAIL simulated mailbox', () => {
  it('WEB-MAIL-01 shows my e-mails in the current language', async () => {
    const h = await startApp();
    await h.click('nav-emails');
    await h.go('#/emails');
    expect(h.$('view').dataset.view).toBe('login');
    await h.login();
    await h.go('#/emails');
    expect(h.$('view').dataset.state).toBe('empty');
    await h.store.put('emails', {
      id: 'MAIL-000001',
      userId: 'standard_user',
      to: 'standard.user@example.test',
      template: 'orderConfirmed',
      data: { orderId: 'ORD-1', total: 3780 },
      date: '2026-10-12T08:00:00.000Z',
    });
    await h.store.put('emails', {
      id: 'MAIL-000002',
      userId: 'standard_user',
      to: 'standard.user@example.test',
      template: 'backInStock',
      data: { productId: 9, product: '<b>Lampe</b>' },
      date: '2026-10-12T09:00:00.000Z',
    });
    await h.go('#/emails');
    expect(h.text('email-subject-MAIL-000001')).toBe('Commande ORD-1 confirmée');
    expect(h.text('email-MAIL-000001')).toContain('Bonjour Ada,');
    expect(h.text('email-MAIL-000001')).toContain('37,80 €');
    expect(h.text('email-subject-MAIL-000002')).toBe('<b>Lampe</b> est de retour en stock');
    expect(h.all('email-MAIL').map((item) => item.dataset.template)).toEqual([
      'backInStock',
      'orderConfirmed',
    ]);
    await h.click('lang-en');
    expect(h.text('email-subject-MAIL-000001')).toBe('Order ORD-1 confirmed');
  });
  it('WEB-MAIL-02 every template has a subject and a text', () => {
    for (const name of EMAIL_TEMPLATES)
      for (const part of ['subject', 'text'])
        expect(hasKey('fr', `email.${name}.${part}`)).toBe(true);
  });
});

describe('WEB-EXO guided exercises', () => {
  it('WEB-EXO-01 filters by level and remembers the progress', async () => {
    const h = await startApp();
    await h.go('#/exercises');
    expect(h.root.querySelectorAll('[data-exercise]')).toHaveLength(EXERCISES.length);
    await h.change('[data-testid="exercise-level"]', 'beginner');
    const beginners = EXERCISES.filter((exercise) => exercise.level === 'beginner');
    expect(h.root.querySelectorAll('[data-exercise]')).toHaveLength(beginners.length);
    const tick = async (checked) => {
      h.check('[data-testid="exercise-done-EXO-01"]', checked);
      await h.change('[data-testid="exercise-done-EXO-01"]', 'on');
    };
    await tick(true);
    expect(h.text('exercises-progress')).toBe(`1 exercice(s) fait(s) sur ${EXERCISES.length}`);
    const again = await startApp({ storage: h.storage, hash: '#/exercises' });
    expect(again.$('exercise-done-EXO-01').checked).toBe(true);
    again.check('[data-testid="exercise-done-EXO-01"]', false);
    await again.change('[data-testid="exercise-done-EXO-01"]', 'on');
    expect(again.text('exercises-progress')).toContain('0 exercice');
  });
  it('WEB-EXO-02 every exercise has a text and never names a deliberate defect', () => {
    expect(new Set(EXERCISES.map(({ id }) => id)).size).toBe(EXERCISES.length);
    for (const { id, level } of EXERCISES) {
      expect(LEVELS).toContain(level);
      const text = `${t(`exercise.${id}.title`)} ${t(`exercise.${id}.goal`)}`;
      expect(text).not.toContain('exercise.');
      expect(text).not.toMatch(/FAULT-|EC-\d/);
    }
  });
});
