import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { isNative } from '../platform';

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

/**
 * Null when no Supabase project is configured. The app then runs in its original browser-only mode,
 * which keeps development, tests and the single-file build working without any account.
 *
 * Only the public anon key belongs here. The service_role key must never be put in front-end code.
 */
export const supabase: SupabaseClient | null =
  url && key
    ? createClient(url, key, {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
          detectSessionInUrl: true,
          // PKCE keeps tokens out of the URL hash, which the app already uses for its own navigation.
          flowType: 'pkce',
        },
      })
    : null;

export const authFeatures = {
  enabled: supabase !== null,
  /** Google refuses sign-in from inside an app's web view, so the apps use email and password only. */
  google: import.meta.env.VITE_AUTH_GOOGLE !== '0' && !isNative(),
  /** Phone sign-in needs an SMS provider configured in Supabase. Off until VITE_AUTH_PHONE=1. */
  phone: import.meta.env.VITE_AUTH_PHONE === '1',
};

/**
 * Whether Supabase actually has Google sign-in turned on. The build flag above only says the app may
 * offer it; if the provider is off in the dashboard, tapping the button would end in an error page.
 * Asked once, when this module loads, so the answer is usually ready before the sign-in screen draws.
 * If the question itself fails, fall back to the flag (sign-in would not work then anyway).
 */
let googleAnswer: boolean | null = authFeatures.google ? null : false;
export const googleReady: Promise<boolean> =
  authFeatures.google && url && key
    ? fetch(`${url.replace(/\/$/, '')}/auth/v1/settings`, { headers: { apikey: key } })
        .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
        .then((s: { external?: Record<string, boolean> }) => s?.external?.google === true)
        .catch(() => true)
        .then((on) => (googleAnswer = on))
    : Promise.resolve(false);
/** The answer if it is already known, otherwise null. */
export const googleKnown = (): boolean | null => googleAnswer;
