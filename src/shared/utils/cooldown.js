// Reads how long to wait from a 429 message, with a fallback.
export function cooldownFromMessage(message, fallbackMs) {
  const match = /(\d+)\s*(?:seconds?|secs?)\b/i.exec(message ?? '');
  return match ? Number(match[1]) * 1000 : fallbackMs;
}
