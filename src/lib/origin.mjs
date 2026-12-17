// Maps a post to its "origin" (source) for the origin filter pills.
// Computed at build time from the post's group name and URL, so posts.json stays untouched.

const MICROSOFT_GROUPS = new Set([
  '.net blog',
  'microsoft devblogs',
  'microsoft for developers',
  'microsoft learn',
  'microsoft research',
  'windows developer blog',
]);

function parseUrl(url) {
  try {
    const u = new URL(url);
    return { host: u.hostname.toLowerCase(), path: u.pathname.toLowerCase() };
  } catch {
    return { host: '', path: '' };
  }
}

function isMicrosoftHost(host) {
  return (
    host === 'microsoft.com' ||
    host.endsWith('.microsoft.com') ||
    host === 'blogs.windows.com' ||
    host.endsWith('.visualstudio.com')
  );
}

export function originOf(post) {
  const group = String(post.group || '').trim();
  const url = String(post.url || '').trim();
  const { host, path } = parseUrl(url);

  // Kode Haven's own blog posts (relative URLs).
  if (group === 'Kode Haven' || (url.startsWith('/') && !url.startsWith('//'))) return 'Kode Haven';

  // All Microsoft properties -> one origin.
  if (isMicrosoftHost(host) || MICROSOFT_GROUPS.has(group.toLowerCase())) return 'Microsoft Blogs';

  // Javarevisited publishes on Substack and on Medium (some Medium copies are labelled "Medium").
  if (
    group.toLowerCase() === 'javarevisited' ||
    host === 'javarevisited.substack.com' ||
    host === 'blog.javarevisited.com' ||
    ((host === 'medium.com' || host.endsWith('.medium.com')) && path.startsWith('/javarevisited/'))
  ) {
    return 'Javarevisited';
  }

  return group || host.replace(/^www\./, '') || 'Unknown';
}
