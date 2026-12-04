// Public sign-in, registration, phone verification and password reset requests.
import { httpClient } from '@core/http/httpClient.js';

const open = { auth: false };

export const authApi = {
  register: (body) => httpClient.post('/register-user', body, open),

  verifyPhone: ({ phoneNumber, otp }) => httpClient.post('/phone-number/verify', { phoneNumber, otp }, open),

  resendPhoneVerification: ({ phoneNumber }) => httpClient.post('/phone-number/resend-verification', { phoneNumber }, open),

  login: ({ username, password }) => httpClient.post('/auth/login', { username, password }, open),

  requestPasswordReset: ({ phoneNumber }) => httpClient.post('/password-reset/request', { phoneNumber }, open),

  verifyResetOtp: ({ phoneNumber, otp }) => httpClient.post('/password-reset/verify-otp', { phoneNumber, otp }, open),

  completePasswordReset: ({ resetToken, newPassword, confirmPassword }) =>
    httpClient.post('/password-reset/complete', { resetToken, newPassword, confirmPassword }, open),
};
