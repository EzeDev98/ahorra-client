// Local stand-in for the push endpoints that keeps the subscription on this device.
const KEY = 'ahorra.standin.push';
const REMINDER_KEY = 'ahorra.standin.reminder';

export const pushStandIn = {
  subscribe: async ({ endpoint, keys }) => {
    try {
      localStorage.setItem(KEY, JSON.stringify({ endpoint, keys }));
    } catch {
    }
  },

  getReminder: async () => {
    try {
      return { enabled: localStorage.getItem(REMINDER_KEY) === 'on' };
    } catch {
      return { enabled: false };
    }
  },

  setReminder: async (enabled) => {
    try {
      if (enabled) localStorage.setItem(REMINDER_KEY, 'on');
      else localStorage.removeItem(REMINDER_KEY);
    } catch {
    }
  },

  unsubscribe: async () => {
    try {
      localStorage.removeItem(KEY);
    } catch {
    }
  },
};
