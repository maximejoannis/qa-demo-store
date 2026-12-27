import { describe, expect, it } from 'vitest';
import { memoryStorage, startApp } from './harness.js';

async function cartWith(h, ids) {
  await h.go('#/products');
  for (const id of ids) {
    await h.go(`#/products/${String(id)}`);
    await h.submit('[data-form="detailCart"]');
  }
  await h.go('#/cart');
}

/** Goes through the address, delivery and payment steps, up to the review. */
async function reachReview(h) {
  await h.go('#/checkout');
  await h.submit('[data-form="checkoutStep"]');
  await h.submit('[data-form="checkoutStep"]');
  h.fill('[data-testid="payment-card"]', '4242 4242 4242 4242');
  await h.submit('[data-form="checkoutStep"]');
}

/** Orders created by the test (the demo data also contains older ones). */
const ordersOf = async (h) =>
  (await h.store.list('orders')).filter((order) => order.date.startsWith('2026-10-12'));

describe('WEB-CART cart and quote', () => {
  it('WEB-CART-01 server-computed totals, VAT lines and delivery estimate', async () => {
    const h = await startApp();
    await cartWith(h, [17, 17, 1]);
    expect(h.text('cart-item-17')).toContain('2');
    expect(h.text('cart-total')).toBe('129,79 €');
    expect(h.text('vat-2000')).toContain('13,33');
    expect(h.text('vat-550')).toContain('2,60');
    expect(h.text('delivery-estimate')).toContain('15 octobre 2026');
    expect(h.text('summary-shipping')).toContain('Offerte');
  });
  it('WEB-CART-02 quantities, coupons, shipping and country', async () => {
    const h = await startApp();
    await cartWith(h, [6]);
    expect(h.text('summary-shipping')).toContain('4,90');
    await h.change('[data-testid="cart-qty-6"]', '3');
    expect(h.text('cart-total')).toBe('49,87 €');
    await h.change('[data-testid="cart-qty-6"]', '30');
    expect(h.message()).toContain('quantité entière');
    h.fill('[data-testid="coupon-input"]', 'nope');
    await h.submit('[data-form="coupon"]');
    expect(h.message()).toBe("Code promo inconnu. Vérifiez l'orthographe.");
    h.fill('[data-testid="coupon-input"]', 'save20');
    await h.submit('[data-form="coupon"]');
    expect(h.message()).toContain('100,00 €');
    h.fill('[data-testid="coupon-input"]', 'welcome10');
    await h.submit('[data-form="coupon"]');
    expect(h.message()).toBe('Code WELCOME10 appliqué.');
    expect(h.text('summary-discount')).toContain('4,50');
    await h.click('coupon-remove');
    expect(h.maybe('summary-discount')).toBeNull();
    h.fill('[data-testid="coupon-input"]', ' ');
    await h.submit('[data-form="coupon"]');
    await h.change('[data-testid="shipping-method"]', 'express');
    expect(h.text('summary-shipping')).toContain('12,90');
    await h.change('[data-testid="shipping-country"]', 'US');
    expect(h.text('summary-shipping')).toContain('39,90');
    await h.change('[data-testid="shipping-method"]', 'pickup');
    expect(h.$('view').textContent).toContain("n'est pas disponible pour ce pays");
    expect(h.$('checkout-link').getAttribute('aria-disabled')).toBe('true');
    await h.click('cart-remove-6');
    expect(h.$('view').textContent).toContain('Votre panier est vide');
  });
  it('WEB-CART-03 cart survives a reload but expires after 30 days', async () => {
    const h = await startApp();
    await cartWith(h, [4]);
    const kept = await startApp({ storage: h.storage });
    expect(kept.text('cart-badge')).toBe('1');
    h.storage.setItem(
      'qads2:cart',
      JSON.stringify({ lines: [{ productId: 4, qty: 1 }], updatedAt: '2026-09-01' }),
    );
    const expired = await startApp({ storage: h.storage });
    expect(expired.text('cart-badge')).toBe('0');
    expect(h.storage.getItem('qads2:cart')).toBeNull();
  });
  it('WEB-CART-04 v1 data or corrupted values in localStorage never block the start-up', async () => {
    // Same origin as v1 (localhost:5173, GitHub Pages): v1 stored `qads:cart` as an array.
    const storage = memoryStorage({
      'qads:cart': JSON.stringify([{ id: 3, qty: 1 }]),
      'qads:users': JSON.stringify([{ username: 'x', password: 'clear' }]),
      'qads:preferences': JSON.stringify({ sort: 'price' }),
      'qads2:cart': JSON.stringify([{ id: 3, quantity: 2 }]),
      'qads2:consent': '{"date": 12}',
      'qads2:recent': 'not json',
      'qads2:prefs': JSON.stringify({ theme: 'pink', sort: 'nope', perPage: 1000 }),
    });
    const h = await startApp({ storage });
    expect(h.$('view').dataset.state).toBe('ready');
    expect(h.text('cart-badge')).toBe('0');
    expect(h.maybe('consent-banner')).not.toBeNull();
    expect(storage.getItem('qads2:cart')).toBeNull();
    expect(storage.getItem('qads2:consent')).toBeNull();
    expect(storage.getItem('qads2:recent')).toBeNull();
    expect(storage.getItem('qads:users')).not.toBeNull(); // v1 data is left untouched
    const partial = await startApp({
      storage: memoryStorage({
        'qads2:cart': JSON.stringify({
          lines: [null, 'x', { productId: 4, qty: 1 }],
          updatedAt: '2026-10-12',
        }),
      }),
    });
    expect(partial.text('cart-badge')).toBe('1');
  });
});

describe('WEB-CHK checkout', () => {
  it('WEB-CHK-01 full checkout with loyalty points and 3 installments', async () => {
    const h = await startApp();
    await h.go('#/checkout');
    expect(h.$('view').dataset.view).toBe('login');
    await h.login('premium_user');
    await cartWith(h, [13]);
    await h.click('checkout-link');
    await h.go('#/checkout');
    expect(h.$('checkout-step-address').getAttribute('aria-current')).toBe('step');
    expect(h.$('checkout-address').value).toBe('10 rue des Tests');
    await h.submit('[data-form="checkoutStep"]');
    h.fill('[data-testid="loyalty-redeem"]', '150');
    await h.submit('[data-form="checkoutStep"]');
    expect(h.message()).toContain('tranches de 100');
    h.fill('[data-testid="loyalty-redeem"]', '200');
    await h.submit('[data-form="checkoutStep"]');
    expect(h.text('cart-total')).toBe('189,99 €');
    h.fill('[data-testid="payment-card"]', '4242 4242 4242 4242');
    await h.change('[data-testid="installments-choice"]', '3');
    await h.submit('[data-form="checkoutStep"]');
    expect(h.$('view').textContent).toContain('3 fois sans frais');
    await h.click('checkout-back');
    expect(h.$('checkout-step-payment').getAttribute('aria-current')).toBe('step');
    await h.submit('[data-form="checkoutStep"]');
    await h.submit('[data-form="checkoutStep"]');
    expect(h.$('view').dataset.view).toBe('confirmation');
    expect(h.text('order-confirmation')).toBe('Commande confirmée');
    expect(h.text('order-number')).toMatch(/^ORD-/);
    expect(h.$('view').textContent).toContain('3 fois');
    expect(h.text('cart-badge')).toBe('0');
    await h.go('#/loyalty');
    expect(h.text('loyalty-balance')).toBe('420');
    expect(h.text('loyalty-tier')).toBe('Argent');
    expect(h.text('loyalty-history')).toContain('Points utilisés');
  });
  it('WEB-CHK-02 validation, declined card and pay on delivery', async () => {
    const h = await startApp();
    await h.login();
    await cartWith(h, [4]);
    await h.go('#/checkout');
    h.fill('[data-testid="checkout-field-zip"]', '!');
    await h.submit('[data-form="checkoutStep"]');
    expect(h.message()).toContain('Complétez tous les champs');
    h.fill('[data-testid="checkout-field-zip"]', '69001');
    await h.submit('[data-form="checkoutStep"]');
    await h.submit('[data-form="checkoutStep"]');
    expect(h.$('view').textContent).toContain('de 100 € à 2 000 €');
    h.fill('[data-testid="payment-card"]', '4000000000000002');
    await h.submit('[data-form="checkoutStep"]');
    await h.submit('[data-form="checkoutStep"]');
    expect(h.message()).toContain('Paiement refusé');
    await h.click('checkout-back');
    await h.change('[data-testid="payment-method"]', 'pod');
    await h.submit('[data-form="checkoutStep"]');
    await h.submit('[data-form="checkoutStep"]');
    expect(h.text('order-confirmation')).toBe('Commande confirmée');
  });
  it('WEB-CHK-03 empty checkout and quote expiry message', async () => {
    const h = await startApp();
    await h.login();
    await h.go('#/checkout');
    expect(h.$('view').textContent).toContain('Votre panier est vide');
  });
  it('WEB-CHK-04 a price change is shown and must be confirmed again', async () => {
    const h = await startApp();
    await h.login();
    await cartWith(h, [18]);
    await reachReview(h);
    expect(h.text('cart-total')).toBe('37,80 €');
    const product = await h.store.get('products', '18');
    await h.store.put('products', { ...product, price: 9990 });

    await h.submit('[data-form="checkoutStep"]');
    expect(h.message()).toBe(
      'Les prix ont changé (nouveau total : 99,90 €). Vérifiez votre panier.',
    );
    expect(h.$('view').dataset.view).toBe('checkout');
    expect(h.text('cart-total')).toBe('99,90 €');
    expect(await ordersOf(h)).toHaveLength(0);

    await h.submit('[data-form="checkoutStep"]');
    expect(h.$('view').dataset.view).toBe('confirmation');
    expect((await ordersOf(h)).map((order) => order.totals.total)).toEqual([9990]);
  });
  it('WEB-CHK-04 an expired quote or a missing total also needs a new confirmation', async () => {
    const h = await startApp();
    await h.login();
    await cartWith(h, [18]);
    await reachReview(h);
    await h.api.post('/demo/clock', { now: '2026-10-12T10:15:00+02:00' });
    await h.submit('[data-form="checkoutStep"]');
    expect(h.message()).toContain('Le devis a expiré');

    h.app.state.quote = null;
    await h.submit('[data-form="checkoutStep"]');
    expect(h.message()).toContain('Le total a été recalculé');
    expect(h.text('cart-total')).toBe('37,80 €');

    h.app.state.quote = null;
    h.api.injection.fail = { quotes: 503 };
    await h.submit('[data-form="checkoutStep"]');
    expect(h.maybe('cart-total')).toBeNull();
    expect(await ordersOf(h)).toHaveLength(0);
  });
  it('WEB-CHK-06 the second click of a double click never validates another screen', async () => {
    const h = await startApp();
    await h.login();
    await cartWith(h, [18]);
    await h.go('#/checkout');
    const form = () => h.root.querySelector('[data-form="checkoutStep"]');
    /** Clicks like a browser: the form is sent unless the application prevents it. */
    const click = async (detail) => {
      let sent = false;
      form().addEventListener('submit', () => (sent = true), { once: true });
      const button = h.maybe('place-order') ?? h.$('checkout-next');
      button.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, detail }));
      await h.settle();
      return sent;
    };
    expect(await click(1)).toBe(true);
    expect(await click(2)).toBe(false);
    expect(await click(1)).toBe(true);
    h.fill('[data-testid="payment-card"]', '4242 4242 4242 4242');
    expect(await click(1)).toBe(true);
    expect(await click(2)).toBe(false);
    expect(h.$('checkout-step-review').getAttribute('aria-current')).toBe('step');
    expect(await ordersOf(h)).toHaveLength(0);

    // Same rule for a total that changes between the two clicks.
    const product = await h.store.get('products', '18');
    await h.store.put('products', { ...product, price: 9990 });
    expect(await click(1)).toBe(true);
    expect(await click(2)).toBe(false);
    expect(await ordersOf(h)).toHaveLength(0);
    expect(await click(1)).toBe(true);
    expect(await ordersOf(h)).toHaveLength(1);
  });
  it('WEB-FORM-01 an invalid field is named, marked and focused', async () => {
    const h = await startApp();
    await h.login();
    await cartWith(h, [18]);
    await h.go('#/checkout');
    h.fill('[data-testid="checkout-address"]', 'ab');
    h.fill('[data-testid="checkout-field-city"]', '');
    await h.submit('[data-form="checkoutStep"]');
    expect(h.message()).toBe(
      'Complétez tous les champs obligatoires. Adresse : 3 à 120 caractères. Ville : champ obligatoire.',
    );
    const address = h.$('checkout-address');
    expect(address.getAttribute('aria-invalid')).toBe('true');
    const error = document.getElementById(address.getAttribute('aria-describedby'));
    expect(error.textContent).toBe('Adresse : 3 à 120 caractères.');
    expect(document.activeElement).toBe(address);
    expect(h.$('checkout-field-zip').hasAttribute('aria-invalid')).toBe(false);

    h.fill('[data-testid="checkout-address"]', '1 rue du Test');
    h.fill('[data-testid="checkout-field-city"]', 'Lyon');
    await h.submit('[data-form="checkoutStep"]');
    expect(h.$('checkout-step-delivery').getAttribute('aria-current')).toBe('step');
  });
  it('WEB-CART-05 a cart changed in another tab is updated here', async () => {
    const h = await startApp();
    await cartWith(h, [18]);
    h.storage.setItem(
      'qads2:cart',
      JSON.stringify({ lines: [{ productId: 18, qty: 2 }], updatedAt: '2026-10-12' }),
    );
    await h.app.storageChanged('qads2:prefs');
    expect(h.text('cart-badge')).toBe('1');
    await h.app.storageChanged('qads2:cart');
    expect(h.text('cart-badge')).toBe('2');
    expect(h.$('cart-qty-18').value).toBe('2');
    await h.go('#/products');
    h.storage.removeItem('qads2:cart');
    await h.app.storageChanged(null);
    expect(h.text('cart-badge')).toBe('0');
  });
  it('WEB-CHK-05 sending the order twice creates a single order', async () => {
    const h = await startApp();
    await h.login();
    await cartWith(h, [18]);
    await reachReview(h);
    const form = h.root.querySelector('[data-form="checkoutStep"]');
    for (let time = 0; time < 2; time += 1)
      form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    await h.settle();
    expect(h.$('view').dataset.view).toBe('confirmation');
    const orders = await ordersOf(h);
    expect(orders).toHaveLength(1);
    expect(h.text('order-number')).toBe(orders[0].id);
  });
  it('WEB-CHK-01 the delivery step shows the country of the address', async () => {
    const h = await startApp();
    await h.login();
    await cartWith(h, [18]);
    await h.go('#/checkout');
    h.fill('[data-testid="checkout-field-country"]', 'DE');
    await h.submit('[data-form="checkoutStep"]');
    expect(h.$('shipping-country').value).toBe('DE');
    await h.change('[data-testid="shipping-country"]', 'BE');
    expect(h.$('shipping-country').value).toBe('BE');
    await h.submit('[data-form="checkoutStep"]');
    await h.submit('[data-form="checkoutStep"]');
    expect(h.$('view').textContent).toContain('Belgique');
  });
});
