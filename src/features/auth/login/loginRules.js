// Checks that both login fields are filled.
export function validateLogin(values) {
  const errors = {};
  if (!values.username.trim()) errors.username = 'Username is required.';
  if (!values.password) errors.password = 'Password is required.';
  return errors;
}

export const UNVERIFIED_MESSAGE = /unverified|not (yet )?verified|verify your (phone|number|account)|phone.{0,20}verif/i;
