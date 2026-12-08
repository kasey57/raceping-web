// Shared site constants (single source of truth for links and assets).
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || '';

// Public files need the base path when the site is hosted under a sub-path.
export const asset = (path) => `${BASE_PATH}${path}`;

export const ICON_SRC = asset('/icon.png');

export function localizedPath(path, lang) {
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  if (lang !== 'pl') return cleanPath;
  return cleanPath === '/' ? '/pl/' : `/pl${cleanPath}`;
}

// OAuth2 invite; scopes and permissions come from the app's default install settings in the Discord developer portal.
export const INVITE_URL =
  'https://discord.com/oauth2/authorize?client_id=1558550077948043345';

// Suppi is for supporters in Poland; Buy Me a Coffee is for supporters abroad.
export const SUPPI_URL = 'https://www.suppi.pl/kaseyowski';
export const BMC_URL = 'https://buymeacoffee.com/kaseyowski';
