// All the words on the waiting screen shown while the servers wake up.
export const WAKE = {
  title: 'Waking up the servers',
  slowTitle: 'Still waking up',
  waiting: 'Please be patient. This can take a few minutes the first time. We will continue automatically as soon as it is ready.',
  slow: 'This is taking longer than usual. We are still trying and will continue automatically. You can wait here or cancel.',
  failed: 'The servers did not respond. You can try again, or come back in a few minutes.',
  retry: 'Try again',
  cancel: 'Cancel',
};

export const APP_SERVER_LABEL = 'App server';

// Names shown for the services the server reports in its readiness answer.
export const SERVICE_LABELS = {
  database: 'Database',
  auth: 'Sign-in service',
};

export const STATUS_LABELS = {
  waking: 'waking up',
  ready: 'ready',
  failed: 'not responding',
};
