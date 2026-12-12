// The app shell: network gate, startup gate, toasts, router and the update prompt.
import { BrowserRouter } from 'react-router';
import NetworkGate from '@shared/components/feedback/NetworkGate.jsx';
import ToastProvider from '@shared/components/ui/ToastProvider.jsx';
import StartupGate from '@app/startup/StartupGate.jsx';
import ResumeDecision from '@app/startup/ResumeDecision.jsx';
import UpdatePrompt from '@app/update/UpdatePrompt.jsx';
import ReminderSync from '@features/notifications/ReminderSync.jsx';
import AnimatedRoutes from '@app/router/AnimatedRoutes.jsx';
import WakeOverlay from '@app/wake/WakeOverlay.jsx';

export default function App() {
  return (
    <NetworkGate>
      <StartupGate>
        <ToastProvider>
          <BrowserRouter>
            <ResumeDecision />
            <AnimatedRoutes />
            <UpdatePrompt />
            <ReminderSync />
          </BrowserRouter>
        </ToastProvider>
      </StartupGate>
      <WakeOverlay />
    </NetworkGate>
  );
}
