// Loads the spending plan and re-checks it on every visit.
import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '@core/data/queryKeys.js';
import { spendingPlanApi } from './api/spendingPlanApi.js';

export default function usePlan() {
  const query = useQuery({ queryKey: queryKeys.plan.current(), queryFn: spendingPlanApi.get, staleTime: 0 });
  return { plan: query.data };
}
