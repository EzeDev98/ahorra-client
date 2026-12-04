// Masks the middle of a phone number, leaving enough to recognise it.
export function maskPhone(phoneNumber) {
  return `${phoneNumber.slice(0, 4)}••••${phoneNumber.slice(-3)}`;
}
