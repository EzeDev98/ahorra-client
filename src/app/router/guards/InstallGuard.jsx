// Wraps a route that needs the installed app and sends a browser tab to the Install screen.
import { Navigate } from 'react-router';
import { isInstallRequired } from '@core/pwa/installGuard.js';

export default function InstallGuard({ redirectTo, children }) {
  if (!isInstallRequired()) return children;
  return <Navigate to={redirectTo} replace />;
}
