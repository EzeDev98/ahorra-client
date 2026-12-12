// Requests for reading and saving the theme.
import { httpClient } from '@core/http/httpClient.js';

export const appearanceApi = {
  get: () => httpClient.get('/appearance', { wake: 'silent' }),

  set: (theme) => httpClient.put('/appearance', { theme }, { wake: 'silent' }),
};
