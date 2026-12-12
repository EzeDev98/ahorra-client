// Requests for push subscriptions and the reminder setting.
import { httpClient } from '@core/http/httpClient.js';
import { isStandIn } from '@core/http/standIn.js';
import { pushStandIn } from './pushStandIn.js';

const real = {
  subscribe: ({ endpoint, keys }, { wake } = {}) => httpClient.post('/push/subscriptions', { endpoint, keys }, { wake }),

  unsubscribe: (endpoint) => httpClient.delete('/push/subscriptions', { params: { endpoint } }),

  getReminder: ({ wake } = {}) => httpClient.get('/push/reminder', { wake }),

  setReminder: (enabled) => httpClient.put('/push/reminder', { enabled }),
};

export const pushApi = isStandIn('push') ? pushStandIn : real;
