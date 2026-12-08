import Image from 'next/image';
import Link from 'next/link';
import { CookieSettingsButton } from './analytics';
import { translations } from './i18n';
import { ICON_SRC, localizedPath } from './site';

export default function Footer({ lang = 'en' }) {
  const t = translations[lang];
  // The changelog exists only in English.
  const href = (path) => (path === '/changelog' ? path : localizedPath(path, lang));
  const linkClass = 'inline-flex min-h-11 items-center hover:text-white';
  return (
    <footer className="border-t border-white/[0.08] bg-black/10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-zinc-400 sm:px-6 lg:flex-row lg:gap-8">
        <p className="flex items-center gap-2.5 lg:min-w-0">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-panel">
            <Image src={ICON_SRC} alt="" width={23} height={23} className="rounded-md" />
          </span>
          {t.footer.rights}
        </p>
        <p className="min-w-0 max-w-xl text-center text-xs leading-relaxed lg:text-left">{t.footer.disclaimer}</p>
        <p className="flex flex-wrap items-center justify-center gap-x-4 lg:shrink-0 lg:flex-nowrap">
          <Link href={href('/commands')} className={linkClass}>{t.footer.commands}</Link>
          <Link href={href('/changelog')} className={linkClass}>{t.footer.changelog}</Link>
          <Link href={href('/terms')} className={linkClass}>{t.footer.terms}</Link>
          <Link href={href('/privacy')} className={linkClass}>{t.footer.privacy}</Link>
          <CookieSettingsButton label={t.footer.cookies} />
        </p>
      </div>
    </footer>
  );
}
