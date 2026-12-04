// Tells whether an area is answered by a local stand-in listed in VITE_STAND_INS.
import { env } from '@core/config/env.js';

export const isStandIn = (area) => env.standIns.includes(area);
