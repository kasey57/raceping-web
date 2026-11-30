'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useLang } from './LanguageProvider';
import { translations } from './i18n';
import { ICON_SRC, localizedPath } from './site';

export default function Footer({ forceEnglish = false }) {
  const { t: currentT, lang } = useLang();
  const t = forceEnglish ? translations.en : currentT;
  const href = (path) => path === '/changelog'
    ? path
    : localizedPath(path, forceEnglish ? 'en' : lang);
  return (
    <footer className="border-t border-white/[0.08] bg-black/10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-zinc-400 sm:px-6 lg:flex-row lg:gap-8">
        <p className="flex items-center gap-2.5 lg:min-w-0">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-panel">
            <Image src={ICON_SRC} alt="" width={23} height={23} className="rounded-md" />
          </span>
          {t.footer.rights}
        </p>
        <p className="min-w-0 max-w-xl text-center text-xs leading-relaxed lg:text-left">{t.footer.disclaimer}</p>
        <p className="flex flex-wrap items-center justify-center gap-x-4 lg:shrink-0 lg:flex-nowrap">
          <Link href={href('/commands')} className="inline-flex min-h-11 items-center hover:text-white">{t.footer.commands}</Link>
          <Link href={href('/changelog')} className="inline-flex min-h-11 items-center hover:text-white">{t.footer.changelog}</Link>
          <Link href={href('/terms')} className="inline-flex min-h-11 items-center hover:text-white">{t.footer.terms}</Link>
          <Link href={href('/privacy')} className="inline-flex min-h-11 items-center hover:text-white">{t.footer.privacy}</Link>
        </p>
      </div>
    </footer>
  );
}
