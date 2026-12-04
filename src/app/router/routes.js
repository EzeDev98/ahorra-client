// Every path in the app, in one place.
export const ROUTES = Object.freeze({
  onboarding: '/',
  install: '/install',
  welcome: '/welcome',

  register: '/register',
  verifyPhone: '/verify-phone',
  login: '/login',
  forgotPassword: '/forgot-password',
  verifyResetCode: '/forgot-password/verify',
  createNewPassword: '/forgot-password/new-password',

  setupIncome: '/setup/income',
  setupObligations: '/setup/obligations',
  setupLock: '/setup/lock',

  setPin: '/set-pin',
  unlock: '/unlock',

  home: '/home',
  reports: '/reports',
  reportDetail: '/reports/:date',
  insights: '/insights',
  behavior: '/behavior',

  settings: '/settings',
  settingsIncome: '/settings/income',
  settingsObligations: '/settings/obligations',
  settingsAccount: '/settings/account',
  settingsSecurity: '/settings/security',
  changePin: '/settings/security/change-pin',
  lockOff: '/settings/security/lock-off',
  settingsAppearance: '/settings/appearance',
  settingsAbout: '/settings/about',
  settingsReminder: '/settings/reminder',

  gallery: '/gallery',
});

export const reportDetailPath = (date) => ROUTES.reportDetail.replace(':date', encodeURIComponent(date));
