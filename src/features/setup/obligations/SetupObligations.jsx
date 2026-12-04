// First-run setup, step 2 of 2: fixed obligations.
import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '@core/data/queryKeys.js';
import { obligationsApi } from '@features/setup/api/obligationsApi.js';
import LoadingScreen from '@shared/components/feedback/LoadingScreen.jsx';
import SomethingWentWrong from '@shared/components/feedback/SomethingWentWrong.jsx';
import ObligationsForm from './ObligationsForm.jsx';

export default function SetupObligations({ backTo, nextTo }) {
  const { data, isPending, isLoadingError, refetch } = useQuery({
    queryKey: queryKeys.obligations.list(),
    queryFn: obligationsApi.list,
  });

  if (isPending) return <LoadingScreen page />;
  if (isLoadingError) return <SomethingWentWrong onRetry={() => refetch()} />;
  return <ObligationsForm initial={data} backTo={backTo} nextTo={nextTo} />;
}
