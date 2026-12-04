// Wraps a route that needs setup finished and sends a person with no income to income setup.
import { useQuery } from '@tanstack/react-query';
import { Navigate } from 'react-router';
import { queryKeys } from '@core/data/queryKeys.js';
import { incomeApi } from '@features/setup/api/incomeApi.js';
import { obligationsApi } from '@features/setup/api/obligationsApi.js';
import { setupStatus } from '@features/setup/setupStatus.js';
import LoadingScreen from '@shared/components/feedback/LoadingScreen.jsx';
import SomethingWentWrong from '@shared/components/feedback/SomethingWentWrong.jsx';

export default function SetupGuard({ redirectTo, incompleteTo, children }) {
  const { data, isPending, isLoadingError, refetch } = useQuery({
    queryKey: queryKeys.income.current(),
    queryFn: incomeApi.get,
  });

  const complete = setupStatus.isComplete();
  const obligations = useQuery({
    queryKey: queryKeys.obligations.list(),
    queryFn: obligationsApi.list,
    enabled: !complete && data !== undefined && data !== null,
  });

  if (isPending) return <LoadingScreen page />;
  if (isLoadingError) return <SomethingWentWrong onRetry={() => refetch()} />;
  if (data === null) return <Navigate to={redirectTo} replace />;
  if (complete) return children;
  if (obligations.isPending) return <LoadingScreen page />;
  if (obligations.isLoadingError) return <SomethingWentWrong onRetry={() => obligations.refetch()} />;
  if (obligations.data.length > 0) {
    setupStatus.markComplete();
    return children;
  }
  return <Navigate to={incompleteTo} replace />;
}
