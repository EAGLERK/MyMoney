import { describe, expect, it, vi } from 'vitest';
import { breachCount, leakedPasswordError, PWNED_RANGE_URL, sha1Hex } from '../src/auth/pwned';

// SHA-1("password") = 5BAA61E4C9B93F3F0682250B6CF8331B7EE68FD8 (a published test vector).
const answer = (body: string, ok = true) => vi.fn(async () => ({ ok, text: async () => body }) as Response);

describe('pwned passwords', () => {
  it('hashes with SHA-1, upper-case hex', async () => {
    expect(await sha1Hex('password')).toBe('5BAA61E4C9B93F3F0682250B6CF8331B7EE68FD8');
  });

  it('sends only the 5-character hash prefix, with padding asked for', async () => {
    const f = answer('');
    await breachCount('password', f);
    const [url, init] = f.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe(PWNED_RANGE_URL + '5BAA6');
    // The address itself is 'pwnedpasswords.com', so check the path carries nothing but the prefix.
    expect(new URL(url).pathname).toBe('/range/5BAA6');
    expect((init.headers as Record<string, string>)['Add-Padding']).toBe('true');
  });

  it('finds the suffix and returns its count', async () => {
    const f = answer('0018A45C4D1DEF81644B54AB7F969B88D65:1\r\n1E4C9B93F3F0682250B6CF8331B7EE68FD8:9659365\r\n');
    expect(await breachCount('password', f)).toBe(9659365);
    expect(await leakedPasswordError('password', f)).toMatch(/data breach \(9,659,365 times\)/);
  });

  it('passes a password that is not in the range, and ignores padding decoys', async () => {
    expect(await breachCount('password', answer('0018A45C4D1DEF81644B54AB7F969B88D65:3\n'))).toBe(0);
    expect(await breachCount('password', answer('1E4C9B93F3F0682250B6CF8331B7EE68FD8:0\n'))).toBe(0);
    expect(await leakedPasswordError('password', answer(''))).toBeNull();
  });

  it('does not block sign-up when the service fails', async () => {
    expect(await breachCount('password', answer('', false))).toBeNull();
    expect(await breachCount('password', vi.fn(async () => { throw new Error('offline'); }))).toBeNull();
    expect(await leakedPasswordError('password', answer('', false))).toBeNull();
  });
});
