export const DEFAULT_FAVICON_DATA_URI =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%230A2540'/%3E%3Cpath d='M32 14L12 24l20 10 16-8v11h4V24L32 14zm-12 17.5V41c0 5.5 8.9 10 12 10s12-4.5 12-10v-9.5l-12 6-12-6z' fill='%23ffffff'/%3E%3Ccircle cx='48' cy='48' r='11' fill='%2300A8B5' stroke='%23ffffff' stroke-width='2.5'/%3E%3Cpath d='M48 43v10M43 48h10' stroke='%23ffffff' stroke-width='2.5' stroke-linecap='round'/%3E%3C/svg%3E";

function inferIconMimeType(url: string): string | null {
  if (url.startsWith('data:image/svg+xml')) return 'image/svg+xml';
  if (url.startsWith('data:image/png')) return 'image/png';
  if (url.startsWith('data:image/jpeg')) return 'image/jpeg';
  if (url.startsWith('data:image/webp')) return 'image/webp';

  const cleanPath = url.split('?')[0].split('#')[0].toLowerCase();
  if (cleanPath.endsWith('.svg')) return 'image/svg+xml';
  if (cleanPath.endsWith('.png')) return 'image/png';
  if (cleanPath.endsWith('.jpg') || cleanPath.endsWith('.jpeg')) return 'image/jpeg';
  if (cleanPath.endsWith('.webp')) return 'image/webp';
  if (cleanPath.endsWith('.ico')) return 'image/x-icon';
  return null;
}

function upsertHeadLink(id: string, rel: string, href: string, mimeType: string | null) {
  let link = document.getElementById(id) as HTMLLinkElement | null;
  if (!link) {
    link = document.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement | null;
  }
  if (!link) {
    link = document.createElement('link');
    link.id = id;
    link.rel = rel;
    document.head.appendChild(link);
  } else {
    link.id = id;
    link.rel = rel;
  }

  if (mimeType) {
    link.type = mimeType;
  } else {
    link.removeAttribute('type');
  }

  if (link.getAttribute('href') !== href) {
    link.href = href;
  }
}

/**
 * Synchronizes the uploaded or configured institution logo URL with the browser's
 * favicon and Apple touch icon, falling back to the default Fortune College emblem.
 */
export function syncAppFavicon(logoUrl?: string, institutionName?: string): void {
  if (typeof document === 'undefined') return;

  const trimmedLogo = logoUrl?.trim() || '';
  const targetHref = trimmedLogo || DEFAULT_FAVICON_DATA_URI;
  const mimeType = inferIconMimeType(targetHref);

  upsertHeadLink('app-favicon', 'icon', targetHref, mimeType);
  upsertHeadLink('app-shortcut-icon', 'shortcut icon', targetHref, mimeType);
  upsertHeadLink('app-apple-touch-icon', 'apple-touch-icon', targetHref, null);

  if (institutionName?.trim()) {
    document.title = `${institutionName.trim()} | Excellence in Nursing Education`;
  }
}
