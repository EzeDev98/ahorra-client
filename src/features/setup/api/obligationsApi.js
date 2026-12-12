// Requests for fixed obligations.
import { httpClient } from '@core/http/httpClient.js';
import { isStandIn } from '@core/http/standIn.js';
import { obligationsStandIn } from './obligationsStandIn.js';

const real = {
  list: ({ wake } = {}) => httpClient.get('/obligations', { wake }),

  create: ({ name, amount, cadence }) => httpClient.post('/obligations', { name, amount, cadence }),

  update: (id, { name, amount, cadence, active }) =>
    httpClient.put(`/obligations/${encodeURIComponent(id)}`, { name, amount, cadence, active }),

  remove: (id) => httpClient.delete(`/obligations/${encodeURIComponent(id)}`),
};

export const obligationsApi = isStandIn('obligations') ? obligationsStandIn : real;
