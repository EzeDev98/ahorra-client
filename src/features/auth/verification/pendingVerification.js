// Keeps who is waiting to verify their phone, between screens.
const KEY = 'ahorra.pendingVerification';

export const RESEND_COOLDOWN_MS = 60_000;

let memory = null;

function readStored() {
  try {
    const parsed = JSON.parse(sessionStorage.getItem(KEY));
    return parsed && typeof parsed.phoneNumber === 'string' ? parsed : null;
  } catch {
    return null;
  }
}

function write(value) {
  memory = value;
  try {
    sessionStorage.setItem(KEY, JSON.stringify(value));
  } catch {
  }
}

export const pendingVerification = {
  get: () => readStored() ?? memory,

  set: ({ phoneNumber, username, resendAvailableAt }) => write({ phoneNumber, username, resendAvailableAt }),

  update(changes) {
    const current = this.get();
    if (current) write({ ...current, ...changes });
  },

  clear() {
    memory = null;
    try {
      sessionStorage.removeItem(KEY);
    } catch {
    }
  },
};
