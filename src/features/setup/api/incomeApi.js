// Requests for reading and setting income.
import { httpClient } from '@core/http/httpClient.js';

export const incomeApi = {
  async get({ wake } = {}) {
    try {
      return await httpClient.get('/income', { wake });
    } catch (error) {
      if (error.isNotFound) return null;
      throw error;
    }
  },

  set: ({ minAmount, maxAmount, periodType, periodLength }) =>
    httpClient.put('/income', { minAmount, maxAmount, periodType, periodLength }),

  getHistory: () => httpClient.get('/income/history'),

  getVariance: ({ date } = {}) => httpClient.get('/income/variance', { params: { date } }),
};
