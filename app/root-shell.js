import './globals.css';
import { DM_Sans, JetBrains_Mono } from 'next/font/google';
import Analytics from './analytics';
import { translations } from './i18n';
import { ICON_SRC, localizedPath } from './site';

const font = DM_Sans({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dm-sans',
});

// Monospace face for slash commands, series codes and session times.
const mono = JetBrains_Mono({
  subsets: ['latin', 'latin-ext'],
  weight: ['500', '700'],
  variable: '--font-mono',
  display: 'swap',
});

// Shared metadata for both root layouts; pages override title and description.
export function rootMetadata(lang) {
  const t = translations[lang];
  return {
    metadataBase: new URL('https://raceping.xyz'),
    title: t.meta.title,
    description: t.meta.description,
    icons: { icon: ICON_SRC },
  };
}

// Each language has its own root layout so the static HTML carries the right <html lang>.
export default function RootShell({ lang, children }) {
  return (
    <html lang={lang}>
      <body className={`${font.variable} ${mono.variable} bg-carbon font-sans text-zinc-100 antialiased`}>
        {children}
        <Analytics labels={translations[lang].consent} privacyHref={localizedPath('/privacy', lang)} />
      </body>
    </html>
  );
}
