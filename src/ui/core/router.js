export const PROTECTED = {
  checkout: 'user',
  orders: 'user',
  confirmation: 'user',
  invoice: 'user',
  wishlist: 'user',
  profile: 'user',
  loyalty: 'user',
  emails: 'user',
  'my-data': 'user',
  admin: 'admin',
};

export function parseHash(hash) {
  let parts;
  try {
    parts = hash
      .replace(/^#\/?/, '')
      .replace(/\?.*$/, '')
      .split('/')
      .filter(Boolean)
      .map((part) => decodeURIComponent(part));
  } catch {
    // Malformed address (e.g. `#/%`): "page not found", like any unknown address.
    parts = ['not-found'];
  }
  const [name = 'products', ...params] = parts;
  return { name, params };
}

export const href = (...parts) =>
  `#/${parts.map((part) => encodeURIComponent(String(part))).join('/')}`;
