/**
 * "In the page" back-end used by `npm run dev` and GitHub Pages: the same routes as the
 * optional Node API, persisted in localStorage (or in memory when storage is blocked).
 */
import { createApi } from './api.js';
import { createWebCryptoPort } from './crypto.js';
import { MemoryDocumentStore } from './store.js';

export const DB_KEY = 'qads2:db';

/** Time left to the browser to hand a localStorage write over to the other tabs (about 3 ms). */
const SHARE_DELAY_MS = 15;

/**
 * Store persisted as one JSON document in localStorage. Falls back to memory only when
 * storage is unavailable or full (private browsing, blocked cookies): the app still works.
 * Tabs share the same data: each transaction first reads what another tab has written, and
 * the Web Locks API (when available) runs the transactions of all tabs one at a time.
 * @param {Pick<Storage, 'getItem' | 'setItem'> | null} storage
 * @param {{ request: (name: string, work: () => Promise<unknown>) => Promise<unknown> } | null} [locks]
 * @returns {{ store: MemoryDocumentStore, persistent: boolean }}
 */
export function createBrowserStore(storage, locks = null) {
  /** @type {Record<string, Record<string, string>>} */
  let mirror = {};
  let persistent = storage !== null;
  /** @type {string | null} Last content read or written by this tab. */
  let known = null;
  let written = false;
  const documents = () =>
    Object.entries(mirror).map(([collection, docs]) => [
      collection,
      Object.entries(docs).map(([id, json]) => ({ id, json })),
    ]);
  try {
    const raw = storage?.getItem(DB_KEY) ?? null;
    known = raw;
    mirror = raw ? JSON.parse(raw) : {};
  } catch {
    mirror = {};
    persistent = false;
  }
  /** Answers as soon as `work` is done, but only lets the next tab in once it can see the result. */
  const lock = (work) =>
    new Promise((resolve, reject) => {
      const turn = async () => {
        written = false;
        await work().then(resolve, reject);
        if (written) await new Promise((next) => setTimeout(next, SHARE_DELAY_MS));
      };
      locks.request(DB_KEY, turn).catch(reject);
    });
  const store = new MemoryDocumentStore({
    persist: (changes) => {
      for (const change of changes) {
        if (change.kind === 'clear') mirror = {};
        else if (change.kind === 'delete') delete mirror[change.collection]?.[change.id];
        else (mirror[change.collection] ??= {})[change.id] = change.json;
      }
      if (persistent) {
        try {
          const raw = JSON.stringify(mirror);
          storage?.setItem(DB_KEY, raw);
          known = raw;
          written = true;
        } catch {
          persistent = false;
        }
      }
      return Promise.resolve();
    },
    refresh: () => {
      if (!persistent) return;
      try {
        const raw = storage?.getItem(DB_KEY) ?? null;
        if (raw === null || raw === known) return;
        mirror = JSON.parse(raw);
        known = raw;
        store.replace(documents());
      } catch {
        // Unreadable data: this tab keeps its own copy.
      }
    },
    ...(persistent && locks ? { lock } : {}),
  });
  store.replace(documents());
  return { store, persistent };
}

const json = (status, body, headers = {}) =>
  new Response(body === undefined ? null : JSON.stringify(body), {
    status,
    headers: { ...(body === undefined ? {} : { 'content-type': 'application/json' }), ...headers },
  });

/**
 * Creates the local back-end and returns a `fetch`-compatible function.
 * @param {{ store: MemoryDocumentStore, basePath: string, origin: string, faultsEnabled?: boolean,
 *   crypto?: ReturnType<typeof createWebCryptoPort>, seedPasswordIterations?: number,
 *   realNow?: () => Date, sleep?: (ms: number) => Promise<void> }} options
 * @returns {Promise<(input: string, init?: RequestInit) => Promise<Response>>}
 */
export async function createLocalFetcher(options) {
  const api = createApi({
    store: options.store,
    crypto: options.crypto ?? createWebCryptoPort({ iterations: 10_000 }),
    config: {
      demoMode: true,
      faultsEnabled: options.faultsEnabled ?? true,
      // Demo passwords are public: few iterations keep the first start instantaneous.
      seedPasswordIterations: options.seedPasswordIterations ?? 1_000,
      sessionTtlMinutes: 480,
    },
    realNow: options.realNow ?? (() => new Date()),
    ...(options.sleep ? { sleep: options.sleep } : {}),
  });
  await api.init();
  const prefix = options.basePath.replace(/\/$/, '');

  return async (input, init = {}) => {
    const url = new URL(input, options.origin);
    let body;
    try {
      body = typeof init.body === 'string' && init.body ? JSON.parse(init.body) : undefined;
    } catch {
      return json(
        400,
        {
          type: 'about:blank',
          title: 'The request was rejected',
          status: 400,
          code: 'BAD_REQUEST',
        },
        { 'content-type': 'application/problem+json' },
      );
    }
    const headers = Object.fromEntries(
      Object.entries(init.headers ?? {}).map(([name, value]) => [
        name.toLowerCase(),
        String(value),
      ]),
    );
    const bearer = /^Bearer ([a-f0-9]{64})$/.exec(headers.authorization ?? '')?.[1] ?? null;
    const response = await api.handle({
      method: (init.method ?? 'GET').toUpperCase(),
      path: url.pathname.startsWith(prefix) ? url.pathname.slice(prefix.length) : url.pathname,
      query: Object.fromEntries(url.searchParams),
      headers,
      body,
      sessionToken: bearer,
    });
    const extra = { ...response.headers };
    if (response.session !== undefined) extra['x-session-token'] = response.session ?? '';
    return json(response.status, response.body, extra);
  };
}
