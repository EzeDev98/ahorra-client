// Keeps the phone number, resend cooldown and reset token across the three reset screens.
const KEY = 'ahorra.passwordReset';

export const RESEND_COOLDOWN_MS = 60_000;

let memory = null;
let resetToken = null;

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

export const passwordResetFlow = {
  get: () => readStored() ?? memory,

  begin({ phoneNumber, resendAvailableAt }) {
    resetToken = null;
    write({ phoneNumber, resendAvailableAt });
  },

  update(changes) {
    const current = this.get();
    if (current) write({ ...current, ...changes });
  },

  getResetToken: () => resetToken,
  setResetToken(token) {
    resetToken = token;
  },
  clearResetToken() {
    resetToken = null;
  },

  clear() {
    memory = null;
    resetToken = null;
    try {
      sessionStorage.removeItem(KEY);
    } catch {
    }
  },
};
