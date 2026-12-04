// The Fixed obligations settings screen, using the same form as setup.
import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '@core/data/queryKeys.js';
import { obligationsApi } from '@features/setup/api/obligationsApi.js';
import ObligationsForm from '@features/setup/obligations/ObligationsForm.jsx';
import LoadingScreen from '@shared/components/feedback/LoadingScreen.jsx';
import SomethingWentWrong from '@shared/components/feedback/SomethingWentWrong.jsx';

export default function SettingsObligations({ backTo }) {
  const { data, isPending, isLoadingError, refetch } = useQuery({
    queryKey: queryKeys.obligations.list(),
    queryFn: obligationsApi.list,
  });

  if (isPending) return <LoadingScreen page />;
  if (isLoadingError) return <SomethingWentWrong onRetry={() => refetch()} />;
  return <ObligationsForm initial={data} backTo={backTo} nextTo={backTo} inSettings />;
}
