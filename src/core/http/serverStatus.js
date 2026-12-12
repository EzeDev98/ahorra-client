// The shared wake-up status of ahorra-server and Internal Auth, and the hook that follows it.
import { useSyncExternalStore } from 'react';
import { env } from '@core/config/env.js';
import { createApiStatus } from './apiStatus.js';

// Internal Auth serves its health on its public address at /actuator/health.
function internalAuthHealthUrl() {
  if (!env.internalAuthUrl) return null;
  try {
    return new URL('/actuator/health', env.internalAuthUrl).toString();
  } catch {
    return null;
  }
}

// The waiting screen appears only after an action has waited a full minute for the servers.
// While the app is open on screen, the readiness check is repeated every 4 minutes. The server answers it by
// checking its database, Redis and Internal Auth, so that one request keeps all of them awake.
export const apiStatus = createApiStatus({
  readyUrl: `${env.apiBaseUrl}/ready`,
  alsoWake: [internalAuthHealthUrl()].filter(Boolean),
  gateDelayMs: 60_000,
  keepAwakeMs: 4 * 60_000,
});

export const useApiStatus = () => useSyncExternalStore(apiStatus.subscribe, apiStatus.getSnapshot);
