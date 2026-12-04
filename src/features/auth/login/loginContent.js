// All the words on the Login screen.
export const TITLE = 'Sign in';
export const DESCRIPTION = 'Welcome back. Enter your username and password.';

export const LABELS = { username: 'Username', password: 'Password' };

export const WRONG_CREDENTIALS = 'Incorrect username or password.';
export const GENERIC_ERROR = 'Something went wrong. Please try again.';

export const MFA = {
  title: 'Extra verification needed',
  text: 'This account asks for a second verification step, which Ahorra cannot complete yet. Please try again later.',
};

export const SESSION_ENDED = {
  revoked: {
    title: 'You were signed out',
    text: 'Your session ended. This can happen if you signed in on another device or changed your password. Sign in again to continue.',
  },
  expired: {
    title: 'Your session expired',
    text: 'Please sign in again to continue.',
  },
  forgotPin: {
    title: 'Sign in to set a new PIN',
    text: 'You signed out because you forgot your PIN. Sign in, then choose a new PIN.',
  },
};
