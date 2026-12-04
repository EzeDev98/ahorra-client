// Loads the categories for the edit sheet's picker.
import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '@core/data/queryKeys.js';
import { categoriesApi } from './api/categoriesApi.js';

export default function useCategories() {
  const query = useQuery({ queryKey: queryKeys.categories.list(), queryFn: categoriesApi.list, staleTime: 5 * 60 * 1000 });
  return { categories: query.data ?? [] };
}
