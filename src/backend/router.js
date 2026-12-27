import { ApiError, toProblem, validationError } from './errors.js';

export function parse(schema, value) {
  const result = schema.safeParse(value);
  if (!result.success) throw validationError(result.error);
  return result.data;
}

/** Decodes a path segment; a malformed one (e.g. `%E0%A4%A`) is a client error, not a crash. */
function decodeSegment(segment) {
  try {
    return decodeURIComponent(segment);
  } catch {
    throw new ApiError(400, 'BAD_REQUEST', 'The request was rejected');
  }
}

export function matchRoute(routes, method, path) {
  const segments = path.split('/').filter(Boolean);
  const allowed = [];
  for (const route of routes) {
    const pattern = route.path.split('/').filter(Boolean);
    if (pattern.length !== segments.length) continue;
    const params = {};
    const matches = pattern.every((part, index) => {
      const segment = segments[index] ?? '';
      if (part.startsWith(':')) {
        params[part.slice(1)] = decodeSegment(segment);
        return true;
      }
      return part === segment;
    });
    if (!matches) continue;
    if (route.method === method) return { route, params };
    allowed.push(route.method);
  }
  return allowed.length ? { allowed } : null;
}

export const ok = (body, status = 200) => ({ status, body });

/** Error response that keeps the transaction's side effects (e.g. failed-login counters). */
export function committedFailure(error) {
  const response = toProblem(error);
  return { status: response.status, body: response.body, headers: response.headers ?? {} };
}
