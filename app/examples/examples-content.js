'use client';

import Image from 'next/image';
import Navbar from '../Navbar';
import Footer from '../Footer';
import FinalCTA from '../FinalCTA';
import { useLang } from '../LanguageProvider';
import { INVITE_URL } from '../site';

const EXAMPLES = [
  { key: 'endurance', file: 'result-endurance.png', width: 522, height: 740, command: '/result-endurance' },
  { key: 'standings', file: 'standings.png', width: 268, height: 432, command: '/standings' },
  { key: 'result', file: 'result.png', width: 504, height: 631, command: '/result' },
  { key: 'last', file: 'last.png', width: 504, height: 631, command: '/last' },
  { key: 'calendar', file: 'calendar.png', width: 507, height: 603, command: '/calendar' },
  { key: 'raceweek', file: 'raceweek.png', width: 521, height: 408, command: '/raceweek' },
  { key: 'schedule', file: 'schedule.png', width: 522, height: 319, command: '/schedule' },
];

export default function ExamplesContent() {
  const { t } = useLang();
  const page = t.examplesPage;
  const renderExample = (example, className) => {
    const copy = page.items[example.key];
    return (
      <article key={example.key} className={className}>
        <div className="border-b border-white/[0.08] p-5 sm:p-6">
          <h2 className="font-display text-xl font-bold">{copy.title}</h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-400">{copy.text}</p>
          <code className="mt-4 inline-block rounded-lg border border-brand/20 bg-brand/10 px-2.5 py-1.5 font-mono text-sm text-red-200">{example.command}</code>
        </div>
        <div className="flex min-h-28 items-start justify-center bg-[#17181c] p-3 sm:p-4">
          <Image
            src={`/examples/${example.file}`}
            alt={`${example.command} — ${copy.title}`}
            width={example.width}
            height={example.height}
            unoptimized={example.file.endsWith('.svg')}
            className="block h-auto max-w-full object-contain object-top"
          />
        </div>
      </article>
    );
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <section className="pb-10 text-center">
          <div aria-hidden className="h-1 w-full bg-gradient-to-r from-brand via-red-400/70 to-transparent" />
          <div className="mx-auto max-w-5xl px-4 pt-14 sm:px-6 sm:pt-20">
            <h1 className="hero-in mx-auto max-w-3xl font-display text-4xl font-extrabold leading-[1.06] tracking-tight sm:text-6xl">{page.hero.title}</h1>
            <p className="hero-in mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-zinc-400" style={{ '--d': '90ms' }}>{page.hero.text}</p>
            {page.hero.note && <p className="mt-6 text-sm text-zinc-400">{page.hero.note}</p>}
            <div className="hero-in mt-8" style={{ '--d': '180ms' }}>
              <a href={INVITE_URL} className="btn-primary">{t.nav.cta}</a>
            </div>
            <p className="mx-auto mt-8 max-w-[60ch] text-sm leading-relaxed text-zinc-400">{page.galleryText}</p>
          </div>
        </section>

        <section aria-label={page.galleryTitle} className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
          <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
            {EXAMPLES.map((example) => renderExample(example, 'surface-card surface-card-hover mb-4 inline-block w-full break-inside-avoid overflow-hidden'))}
          </div>
        </section>
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
