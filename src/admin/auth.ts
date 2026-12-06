const AUTH_KEY = 'hanen_sayari_admin_session_v1';

// Demo credentials for this static site. Replace with a real authentication service before production.
export const ADMIN_EMAIL = 'admin@cabinet-hanensayari.tn';
export const ADMIN_PASSWORD = 'hanen2026';

export function isAdminSignedIn() {
  return localStorage.getItem(AUTH_KEY) === 'signed-in';
}

export function signInAdmin(email: string, password: string) {
  const ok = email.trim().toLowerCase() === ADMIN_EMAIL && password === ADMIN_PASSWORD;
  if (ok) localStorage.setItem(AUTH_KEY, 'signed-in');
  return ok;
}

export function signOutAdmin() {
  localStorage.removeItem(AUTH_KEY);
}
