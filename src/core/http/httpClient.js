// The only place the app talks to the network: tokens, refresh on 401 and error mapping.
import { env } from '@core/config/env.js';
import { apiStatus } from './serverStatus.js';

const SESSION_REVOKED = 'SESSION_REVOKED';
const WAKE_CANCELLED = 'WAKE_CANCELLED';
const WAKE_CANCELLED_MESSAGE = 'The servers are still waking up. Please try again in a moment.';
const WAKING_STATUSES = [502, 503, 504];

const FALLBACK_MESSAGES = {
  0: 'Could not reach the server. Check your connection and try again.',
  401: 'Please sign in again.',
  403: 'You do not have access to this.',
  423: 'Confirm your pending entries to continue.',
  429: 'Too many attempts. Please wait a moment and try again.',
};

function fallbackMessage(status) {
  if (FALLBACK_MESSAGES[status]) return FALLBACK_MESSAGES[status];
  return status >= 500 ? 'The service is having trouble. Please try again shortly.' : 'Something went wrong. Please try again.';
}

const text = (value) => (typeof value === 'string' && value.trim() ? value : null);
const plainObject = (value) => (value && typeof value === 'object' && !Array.isArray(value) ? value : null);

export class ApiError extends Error {
  constructor({ status, message, code = null, fieldErrors = null, body = null, cause }) {
    super(message, cause ? { cause } : undefined);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
    this.fieldErrors = fieldErrors;
    this.body = body;
  }

  get isNetwork() { return this.status === 0; }
  get isUnauthorized() { return this.status === 401; }
  get isSessionRevoked() { return this.code === SESSION_REVOKED; }
  get isWakeCancelled() { return this.code === WAKE_CANCELLED; }
  get isNotFound() { return this.status === 404; }
  get isConflict() { return this.status === 409; }
  get isGated() { return this.status === 423; }
  get isRateLimited() { return this.status === 429; }
}

let config = {
  getAccessToken: () => null,
  refreshAccessToken: async () => null,
  onSessionRevoked: () => {},
};

export function configureHttpClient(next) {
  config = { ...config, ...next };
}

function buildUrl(path, params) {
  const url = new URL(env.apiBaseUrl + (path.startsWith('/') ? path : `/${path}`));
  Object.entries(params ?? {}).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') url.searchParams.set(key, String(value));
  });
  return url;
}

async function readBody(response) {
  if (response.status === 204) return null;
  const raw = await response.text();
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return raw;
  }
}

function toApiError(status, body) {
  const data = plainObject(body) ?? {};
  return new ApiError({
    status,
    message: text(data.detail) ?? text(data.message) ?? fallbackMessage(status),
    code: text(data.code) ?? text(data.description),
    fieldErrors: plainObject(data.errors),
    body,
  });
}

async function send({ method, url, payload, token, headers, signal }) {
  const requestHeaders = { Accept: 'application/json', ...headers };
  if (payload !== undefined && !(payload instanceof FormData)) requestHeaders['Content-Type'] = 'application/json';
  if (token) requestHeaders.Authorization = `Bearer ${token}`;

  let response;
  try {
    response = await fetch(url, { method, headers: requestHeaders, body: payload, signal });
  } catch (cause) {
    if (cause?.name === 'AbortError') throw cause;
    throw new ApiError({ status: 0, message: fallbackMessage(0), cause });
  }

  const body = await readBody(response);
  if (!response.ok) throw toApiError(response.status, body);
  return body;
}

async function recoverFrom401(error, req) {
  if (error.isSessionRevoked) {
    config.onSessionRevoked(error);
    throw error;
  }
  const freshToken = await config.refreshAccessToken(req.token);
  if (!freshToken) {
    config.onSessionRevoked(error);
    throw error;
  }
  try {
    return await send({ ...req, token: freshToken });
  } catch (retryError) {
    if (retryError instanceof ApiError && retryError.status === 401) config.onSessionRevoked(retryError);
    throw retryError;
  }
}

// Waits until the servers are awake. A background request (wake: 'silent') waits without showing the waiting screen.
// A wait the person cancels from the waiting screen ends as an ApiError, so every screen shows it the usual way.
async function untilAwake(wake) {
  try {
    await apiStatus.ensureReady({ silent: wake === 'silent' });
  } catch (cause) {
    throw new ApiError({ status: 0, code: WAKE_CANCELLED, message: WAKE_CANCELLED_MESSAGE, cause });
  }
}

// True when a failure means the server is asleep or still starting and the request can safely be sent again:
// a gateway answer that did not come from the app, or a network error on a request that only reads.
function looksAsleep(error, method) {
  if (!(error instanceof ApiError)) return false;
  if (WAKING_STATUSES.includes(error.status) && !plainObject(error.body)) return true;
  return error.isNetwork && method === 'GET';
}

async function request(method, path, { body, params, auth = true, headers, signal, wake = 'overlay' } = {}) {
  const req = {
    method,
    url: buildUrl(path, params),
    payload: body === undefined ? undefined : body instanceof FormData ? body : JSON.stringify(body),
    token: auth ? config.getAccessToken() : null,
    headers,
    signal,
  };
  const attempt = async () => {
    try {
      return await send(req);
    } catch (error) {
      if (auth && error instanceof ApiError && error.status === 401) return recoverFrom401(error, req);
      throw error;
    }
  };

  await untilAwake(wake);
  try {
    return await attempt();
  } catch (error) {
    if (!looksAsleep(error, method)) throw error;
  }
  apiStatus.markAsleep();
  await untilAwake(wake);
  return attempt();
}

export const httpClient = {
  get: (path, options) => request('GET', path, options),
  post: (path, body, options) => request('POST', path, { ...options, body }),
  put: (path, body, options) => request('PUT', path, { ...options, body }),
  delete: (path, options) => request('DELETE', path, options),
};
