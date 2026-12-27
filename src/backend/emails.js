import { C } from './types.js';

/**
 * Simulated mailbox: nothing is ever sent. Each event stores a template name and its data;
 * the interface writes the text in the current language.
 */
export const EMAIL_TEMPLATES = [
  'welcome',
  'newsletterConfirmed',
  'passwordChanged',
  'orderConfirmed',
  'orderShipped',
  'orderDelivered',
  'orderCancelled',
  'returnRequested',
  'orderRefunded',
  'backInStock',
];

const STATUS_TEMPLATES = new Map([
  ['Shipped', 'orderShipped'],
  ['Delivered', 'orderDelivered'],
  ['Cancelled', 'orderCancelled'],
  ['Refunded', 'orderRefunded'],
]);

/**
 * Own numbering, so that e-mails never shift the predictable order numbers (`?seed=`).
 * @param {import('./context.js').Context} ctx
 */
export async function sendEmail(ctx, user, template, data = {}) {
  const { last } = (await ctx.store.get(C.meta, 'emails')) ?? { last: 0 };
  await ctx.store.put(C.meta, { id: 'emails', last: last + 1 });
  await ctx.store.put(C.emails, {
    id: `MAIL-${String(last + 1).padStart(6, '0')}`,
    userId: user.id,
    to: user.email,
    template,
    data,
    date: ctx.now.toISOString(),
  });
}

/** Tells the customer about a new order status; anonymized orders have no recipient any more. */
export async function sendStatusEmail(ctx, order) {
  const template = STATUS_TEMPLATES.get(order.status);
  const user = order.userId ? await ctx.store.get(C.users, order.userId) : null;
  if (!template || !user) return;
  await sendEmail(ctx, user, template, {
    orderId: order.id,
    ...(order.status === 'Refunded' ? { amount: order.refunded } : {}),
  });
}

/** Mailbox of one customer, newest first. */
export async function emailsOf(ctx, userId) {
  return (await ctx.store.list(C.emails))
    .filter((email) => email.userId === userId)
    .sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id))
    .map(({ id, to, template, data, date }) => ({ id, to, template, data, date }));
}
