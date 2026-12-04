// All the words on the Verify phone screen.
export const OTP_LENGTH = 6;

export const TITLE = 'Verify your phone';

export const description = (maskedPhone) => `We sent a ${OTP_LENGTH}-digit code to ${maskedPhone}. Enter it below.`;

export const CODE_LABEL = 'Verification code';
export const SHORT_CODE_ERROR = `Enter the ${OTP_LENGTH}-digit code.`;
export const GENERIC_ERROR = 'Something went wrong. Please try again.';
export const VERIFIED_TOAST = 'Phone verified. Sign in to continue.';
export const RESENT_TOAST = 'A new code is on its way.';
