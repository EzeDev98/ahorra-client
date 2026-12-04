// Request for the day status: the gate state and the pending entries.
import { httpClient } from '@core/http/httpClient.js';

export const dayApi = {
  getStatus: () => httpClient.get('/day/status'),
};
