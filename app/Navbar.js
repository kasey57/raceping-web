import Image from 'next/image';
import Link from 'next/link';
import MobileMenu from './mobile-menu';
import { translations } from './i18n';
import { ICON_SRC, INVITE_URL, localizedPath } from './site';

// Link to the same page in the other language. `path` is the English path of the current page.
function LangToggle({ lang, path, label }) {
  return (
    <Link
      href={localizedPath(path, lang === 'pl' ? 'en' : 'pl')}
      aria-label={label}
      className="flex min-h-11 w-fit items-center gap-1.5 rounded-lg border border-white/15 px-3 py-2 text-sm font-medium text-zinc-200 hover:border-white/30"
    >
      <span className={lang === 'en' ? 'text-white' : 'text-zinc-400'}>EN</span>
      <span aria-hidden className="text-zinc-500">/</span>
      <span className={lang === 'pl' ? 'text-white' : 'text-zinc-400'}>PL</span>
    </Link>
  );
}

export default function Navbar({ lang = 'en', path = '/', langToggle = true }) {
  const t = translations[lang];
  const links = [
    ['/series', t.nav.series],
    ['/overview', t.nav.examples],
    ['/#features', t.nav.features],
    ['/#commands', t.nav.commands],
    ['/#faq', t.nav.faq],
    ['/#contact', t.nav.contact],
  ].map(([target, label]) => ({ href: localizedPath(target, lang), label }));
  const toggle = langToggle ? <LangToggle lang={lang} path={path} label={t.nav.langLabel} /> : null;

  return (
    <header className="sticky top-0 z-20 border-b border-white/[0.06] bg-carbon/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href={localizedPath('/', lang)} className="flex shrink-0 items-center gap-2.5 font-bold tracking-tight">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-panel shadow-lg shadow-black/20">
            <Image src={ICON_SRC} alt="RacePing" width={29} height={29} className="rounded-lg" />
          </span>
          <span className="max-[400px]:sr-only">RacePing</span>
        </Link>
        <nav className="hidden items-center gap-1 rounded-full border border-white/[0.08] bg-white/[0.025] p-1 text-sm text-zinc-300 lg:flex" aria-label={t.nav.mainNav}>
          {links.map((link) => <Link key={link.href} href={link.href} className="rounded-full px-3 py-2 transition hover:bg-white/[0.07] hover:text-white">{link.label}</Link>)}
        </nav>
        <div className="flex items-center gap-2">
          {toggle && <div className="hidden md:block">{toggle}</div>}
          <a href={INVITE_URL} className="btn-primary min-h-11 rounded-lg px-4 py-2 text-sm">{t.nav.cta}</a>
          <MobileMenu links={links} labels={{ menu: t.nav.menu, close: t.nav.closeMenu, nav: t.nav.mobileNav }} langToggle={toggle} />
        </div>
      </div>
    </header>
  );
}
