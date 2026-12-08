// Shared site constants (single source of truth for links and assets).
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || '';

export const ICON_SRC = `${BASE_PATH}/icon.png`;

export function localizedPath(path, lang) {
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  if (lang !== 'pl') return cleanPath;
  return cleanPath === '/' ? '/pl/' : `/pl${cleanPath}`;
}

// OAuth2 invite: bot + slash commands; View Channel, Send Messages, Embed Links.
export const INVITE_URL =
  'https://discord.com/oauth2/authorize?client_id=1558550077948043345';

// Suppi is for supporters in Poland; Buy Me a Coffee is for supporters abroad.
export const SUPPI_URL = 'https://www.suppi.pl/kaseyowski';
export const BMC_URL = 'https://buymeacoffee.com/kaseyowski';
