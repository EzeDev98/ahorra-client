// Tells whether this window still has to install the app before it can be used.
import { env } from '@core/config/env.js';
import { isPWAInstalled } from './isPWAInstalled.js';

export const isInstallRequired = () => !env.skipInstallGuard && !isPWAInstalled();
