export async function isAdminSignedIn() {
  try { return (await fetch('/api/admin/session', { cache: 'no-store', redirect: 'error' })).ok; }
  catch { return false; }
}
