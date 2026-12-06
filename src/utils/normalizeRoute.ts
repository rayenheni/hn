/**
 * Normalizes legacy or encoded admin URLs before React Router starts.
 *
 * Accepted forms:
 *   /#/admin                 → hash router handles it
 *   /?admin=1                → reliable entry point on static hosts
 *   /admin                   → converted to the hash router when the host serves index.html
 *   /%23/admin or /#%23/admin → '#' was encoded as a path/segment by a host or email client
 */
export function normalizeRoute() {
  const { pathname, search, hash } = window.location;
  let decodedPath = pathname;
  try {
    decodedPath = decodeURIComponent(pathname);
  } catch {
    // Keep the raw path when it contains malformed escapes.
  }

  let route = '';

  // A '#' ended up in the path instead of the fragment (e.g. /%23/admin).
  const encodedHash = decodedPath.match(/#\/?(.*)$/);
  if (encodedHash) route = encodedHash[1];

  // The hash itself may contain an encoded '#' (e.g. #%23/admin).
  const hashValue = hash.replace(/^#/, '');
  if (!route && (hashValue.startsWith('%23') || hashValue.startsWith('/%23'))) {
    try { route = decodeURIComponent(hashValue).replace(/^\/?#\/?/, ''); } catch { route = ''; }
  }

  // Query-string entry points: /?admin=1 or a path restored from a 404 page.
  const params = new URLSearchParams(search);
  if (!route && (params.has('admin') || params.has('administration'))) route = 'admin';
  if (!route && (params.has('from') || params.has('p'))) {
    try { route = decodeURIComponent(params.get('from') || params.get('p') || ''); } catch { route = ''; }
  }

  const knownPaths = ['le-cabinet', 'expertises', 'notre-approche', 'questions', 'articles', 'contact', 'mentions-legales', 'confidentialite'];
  const adminLike = decodedPath === '/admin' || decodedPath.startsWith('/admin/') || decodedPath.includes('/admin/');
  const genericPath = decodedPath.replace(/^\/+/, '').replace(/index\.html$/, '').replace(/\/+$/, '');

  // A deep link served through a host fallback: /admin, /articles/…, /contact…
  if (!route && adminLike) {
    route = genericPath.startsWith('admin') ? genericPath : `admin${decodedPath.split('/admin').pop() || ''}`;
  } else if (!route && (knownPaths.includes(genericPath.split('/')[0]) || genericPath.startsWith('articles/'))) {
    route = genericPath;
  }

  route = route.replace(/[?#].*$/, '').replace(/^\/+/, '').replace(/\/+$/, '');
  if (!route) return;

  const cleanUrl = `/#/${route}`;
  if (`${pathname}${search}${hash}` !== cleanUrl) {
    window.history.replaceState(null, '', cleanUrl);
  }
}
