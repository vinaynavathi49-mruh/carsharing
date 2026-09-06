/**
 * Centralized error handling & data mapping for the service layer.
 *
 * Consumers should never surface raw DB errors to end users; instead use
 * `toFriendlyError` to translate known error codes into safe, user-friendly
 * messages before showing them.

 * @param {unknown} err  the raw error from Supabase / fetch.
 * @param {string} fallback  a safe generic message.
 * @returns {Error}  an Error with a friendly .message.
 */
export function toFriendlyError(err, fallback = 'Something went wrong. Please try again.') {
  const raw = err?.message || err?.error_description || err?.error?.message || '';

  const known = [
    { match: /invalid login credentials/i, msg: 'Incorrect email or password.' },
    { match: /email not confirmed/i, msg: 'Please confirm your email before signing in.' },
    { match: /user already registered/i, msg: 'An account with this email already exists.' },
    { match: /password should be at least/i, msg: 'Password should be at least 6 characters long.' },
    { match: /overlap/i, msg: 'The selected dates overlap with an existing booking for this car.' },
    { match: /own car/i, msg: 'You cannot book your own car.' },
    { match: /row level security/i, msg: 'You do not have permission to perform this action.' },
    { match: /new row violates row-level security/i, msg: 'You are not authorized to do that.' },
    { match: /jwt/i, msg: 'Your session is invalid. Please sign in again.' },
    { match: /failed to fetch/i, msg: 'Network error. Check your connection and try again.' }
  ];

  for (const k of known) {
    if (k.match.test(raw)) {
      return new Error(k.msg);
    }
  }

  return new Error(raw || fallback);
}
