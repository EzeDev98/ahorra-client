// Request for the signed-in user's categories.
import { httpClient } from '@core/http/httpClient.js';

export const categoriesApi = {
  list: () => httpClient.get('/categories'),
};
