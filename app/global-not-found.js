import Link from 'next/link';
import RootShell from './root-shell';
import Navbar from './Navbar';
import Footer from './Footer';
import { translations } from './i18n';
import { localizedPath } from './site';

// Static 404.html for unmatched URLs. One page serves both languages, so the Polish copy follows the English one.
export const metadata = {
  title: 'Page not found | RacePing',
  description: translations.en.notFound.text,
};

export default function GlobalNotFound() {
  const en = translations.en.notFound;
  const pl = translations.pl.notFound;

  return (
    <RootShell lang="en">
      <div className="flex min-h-screen flex-col">
        <Navbar lang="en" path="/" langToggle={false} />
        <main className="flex-1">
          <div aria-hidden className="h-1 w-full bg-gradient-to-r from-brand via-red-400/70 to-transparent" />
          <div className="mx-auto max-w-3xl px-4 pb-20 pt-16 sm:px-6 sm:pt-24">
            <h1 className="hero-in font-display text-4xl font-extrabold leading-[1.06] tracking-tight sm:text-6xl">{en.title}</h1>
            <p className="hero-in mt-5 max-w-xl text-lg leading-relaxed text-zinc-400" style={{ '--d': '90ms' }}>{en.text}</p>
            <div className="hero-in mt-8 flex flex-col gap-3 sm:flex-row" style={{ '--d': '180ms' }}>
              <Link href="/" className="btn-primary">{en.home}</Link>
              <Link href="/series" className="btn-secondary">{en.series}</Link>
              <Link href="/commands" className="btn-secondary">{en.commands}</Link>
            </div>

            <div lang="pl" className="mt-16 border-t border-white/10 pt-8">
              <h2 className="font-display text-xl font-bold text-zinc-100">{pl.title}</h2>
              <p className="mt-2 max-w-xl leading-relaxed text-zinc-400">{pl.text}</p>
              <p className="mt-3 flex flex-wrap gap-x-6 text-sm">
                <Link href={localizedPath('/', 'pl')} className="inline-flex min-h-11 items-center text-red-400 hover:text-red-300">{pl.home} →</Link>
                <Link href={localizedPath('/series', 'pl')} className="inline-flex min-h-11 items-center text-red-400 hover:text-red-300">{pl.series} →</Link>
                <Link href={localizedPath('/commands', 'pl')} className="inline-flex min-h-11 items-center text-red-400 hover:text-red-300">{pl.commands} →</Link>
              </p>
            </div>
          </div>
        </main>
        <Footer lang="en" />
      </div>
    </RootShell>
  );
}
