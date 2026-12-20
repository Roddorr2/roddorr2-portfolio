export interface ObfuscatedEmail {
  /** Base64-encoded reversed local-part (before @). */
  u: string;
  /** Base64-encoded reversed domain-part (after @). */
  d: string;
}

function encodeReversedBase64(value: string): string {
  const reversed = [...value].reverse().join('');
  return Buffer.from(reversed, 'utf8').toString('base64');
}

/**
 * Splits and encodes an email address at build time so the raw address
 * never appears in static HTML output. Decoded client-side at runtime.
 */
export function obfuscateEmail(email: string | undefined): ObfuscatedEmail | null {
  if (!email) return null;
  const atIndex = email.indexOf('@');
  if (atIndex <= 0 || atIndex === email.length - 1) return null;

  return {
    u: encodeReversedBase64(email.slice(0, atIndex)),
    d: encodeReversedBase64(email.slice(atIndex + 1)),
  };
}
