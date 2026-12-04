// Request for the current spending plan.
import { httpClient } from '@core/http/httpClient.js';

export const spendingPlanApi = {
  get: () => httpClient.get('/plan'),
};
