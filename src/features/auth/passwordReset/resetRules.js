// Client-side rules for the reset screens, shared with registration.
import { MIN_PASSWORD_LENGTH, PHONE, cleanPhone } from '@features/auth/register/registerRules.js';

export { cleanPhone };

export function validatePhone(value) {
  if (!value || !value.trim()) return 'Phone number is required.';
  if (!PHONE.test(cleanPhone(value.trim()))) return 'Phone number must be 11 digits and can start with +.';
  return null;
}

export function validateNewPassword({ newPassword, confirmPassword }) {
  const errors = {};

  if (!newPassword) errors.newPassword = 'Password is required.';
  else if (newPassword.length < MIN_PASSWORD_LENGTH) {
    errors.newPassword = `Password must be at least ${MIN_PASSWORD_LENGTH} characters.`;
  }

  if (!confirmPassword) errors.confirmPassword = 'Confirm your new password.';
  else if (confirmPassword !== newPassword) errors.confirmPassword = 'Passwords do not match.';

  return errors;
}
