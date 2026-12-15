/**
 * Refuses passwords that are already public in data breaches, using the Pwned Passwords range API
 * (https://haveibeenpwned.com/API/v3#PwnedPasswords). Supabase does this server-side only on its paid
 * plans, so the app checks before it sends a new password.
 *
 * Privacy: the password never leaves the device. Only the first 5 characters of its SHA-1 hash are sent;
 * the service answers with every hash suffix in that range (padded with decoys) and the match is made here.
 * If the service cannot be reached, the check is skipped rather than blocking sign-up.
 */
export const PWNED_RANGE_URL = 'https://api.pwnedpasswords.com/range/';

export async function sha1Hex(text: string): Promise<string> {
  const buf = await crypto.subtle.digest('SHA-1', new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('').toUpperCase();
}

/** How many times the password appears in known breaches; 0 if never; null if the check could not run. */
export async function breachCount(password: string, fetchImpl: typeof fetch = fetch, timeoutMs = 4000): Promise<number | null> {
  try {
    const hash = await sha1Hex(password);
    const prefix = hash.slice(0, 5);
    const suffix = hash.slice(5);
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), timeoutMs);
    try {
      const res = await fetchImpl(PWNED_RANGE_URL + prefix, { headers: { 'Add-Padding': 'true' }, signal: ctrl.signal });
      if (!res.ok) return null;
      for (const line of (await res.text()).split('\n')) {
        const [s, n] = line.trim().split(':');
        if (s?.toUpperCase() === suffix) return Number(n) || 0; // padding decoys carry a count of 0
      }
      return 0;
    } finally {
      clearTimeout(timer);
    }
  } catch {
    return null;
  }
}

/** An error message for a breached password, or null when it is fine (or the check could not run). */
export async function leakedPasswordError(password: string, fetchImpl?: typeof fetch): Promise<string | null> {
  const n = await breachCount(password, fetchImpl);
  if (!n) return null;
  const times = n === 1 ? 'once' : `${n.toLocaleString('en')} times`;
  return `This password has shown up in a data breach (${times}), so attackers try it first. Choose a different one.`;
}
