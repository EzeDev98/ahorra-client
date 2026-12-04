// All the words in the side panel.
export const PANEL_COPY = {
  today: 'Today',
  unconfirmed: (count) => `${count} unconfirmed`,
  nothingLogged: 'Nothing logged yet',
  gated: 'Today\u2019s total returns once your pending entries are confirmed.',
  loadFailed: 'Could not load today\u2019s total.',
  retry: 'Try again',
  navLabel: 'Main',
  signOut: 'Sign out',
};

export const USUAL_WORDS = {
  above: 'Above your usual',
  below: 'Below your usual',
  about: 'About your usual',
};

export const NAV_ITEMS = [
  { key: 'reports', label: 'Reports' },
  { key: 'insights', label: 'Insights' },
  { key: 'behavior', label: 'Behaviour' },
  { key: 'settings', label: 'Settings' },
];
