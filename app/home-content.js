import Image from 'next/image';
import Link from 'next/link';
import Navbar from './Navbar';
import Footer from './Footer';
import FinalCTA from './FinalCTA';
import SeriesTabs from './series-tabs';
import NextRaceCard from './next-race-card';
import CommandsFilter from './commands-filter';
import { translations } from './i18n';
import { BMC_URL, INVITE_URL, SUPPI_URL, asset, localizedPath } from './site';
import { CompactSeriesTile, seriesGroups } from './series-tiles';

// Hero, filter and card labels that are not part of i18n.js, per language.
const HOME_COPY = {
  en: {
    noServer: 'No Discord server? Add RacePing as an app and use its commands in your DMs.',
    seriesMore: 'Every series in detail →',
    filterLabel: 'Filter commands',
    filters: ['All', 'Race weekend', 'Results', 'Settings & reminders'],
    race: {
      nextWeekend: 'Next race weekend',
      timer: 'Time until the race starts',
      timezone: 'Times in your timezone',
      provisional: 'provisional',
      units: ['days', 'hrs', 'min', 'sec'],
      sessions: { sprintQualifying: 'Sprint Qualifying', sprint: 'Sprint', qualifying: 'Qualifying', race: 'Race' },
    },
  },
  pl: {
    noServer: 'Nie masz serwera? Dodaj RacePing jako aplikację i używaj komend w wiadomościach prywatnych.',
    seriesMore: 'Wszystkie serie ze szczegółami →',
    filterLabel: 'Filtruj komendy',
    filters: ['Wszystkie', 'Weekend wyścigowy', 'Wyniki', 'Ustawienia i przypomnienia'],
    race: {
      nextWeekend: 'Najbliższy weekend',
      timer: 'Czas do startu wyścigu',
      timezone: 'Godziny w Twojej strefie',
      provisional: 'wstępne',
      units: ['dni', 'godz.', 'min', 's'],
      sessions: { sprintQualifying: 'Kwalifikacje do sprintu', sprint: 'Sprint', qualifying: 'Kwalifikacje', race: 'Wyścig' },
    },
  },
};

// Commands shown on the feature cards, in the same order as `t.features` (null = no chip).
const FEATURE_COMMANDS = ['/remindme', '/channel add', '/info', '/result', '/calendar', '/raceweek set', null, null, '/timezone'];

function SectionTitle({ title, text }) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center">
      <h2 className="section-heading">{title}</h2>
      {text && <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">{text}</p>}
    </div>
  );
}

export default function Home({ lang = 'en' }) {
  const t = translations[lang];
  const copy = HOME_COPY[lang];
  const href = (path) => localizedPath(path, lang);
  const seriesTabs = seriesGroups(t).map((group) => ({
    key: group.key,
    name: t.seriesPage.groupNames[group.key],
    count: group.series.length,
    panel: (
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {group.series.map((series) => (
          <CompactSeriesTile key={series.code} series={series} />
        ))}
      </ul>
    ),
  }));
  const supportOptions = [
    { href: SUPPI_URL, cta: t.support.cta, note: t.support.ctaNote, primary: lang === 'pl' },
    { href: BMC_URL, cta: t.support.bmcCta, note: t.support.bmcNote, primary: lang !== 'pl' },
  ].sort((a, b) => b.primary - a.primary);

  return (
    <div className="min-h-screen">
      <Navbar lang={lang} path="/" />
      <main>
        {/* Hero */}
        <section id="top" className="relative overflow-hidden pb-16 text-center lg:text-left">
          <div aria-hidden className="h-1 w-full bg-gradient-to-r from-brand via-red-400/70 to-transparent" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pt-14 sm:px-6 sm:pt-20 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
            <div>
              <h1 className="hero-in mx-auto max-w-3xl font-display text-4xl font-extrabold leading-[1.06] tracking-tight sm:text-6xl lg:mx-0 lg:text-7xl">
                {t.hero.title1}
                <span className="text-brand">{t.hero.title2}</span>
              </h1>
              <p className="hero-in mx-auto mt-5 max-w-xl text-lg leading-relaxed text-zinc-400 lg:mx-0" style={{ '--d': '90ms' }}>{t.hero.subtitle}</p>
              <div className="hero-in mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start" style={{ '--d': '180ms' }}>
                <a href={INVITE_URL} className="btn-primary">{t.hero.ctaPrimary}</a>
                <a href="#commands" className="btn-secondary">{t.hero.ctaSecondary}</a>
              </div>
              <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-zinc-400 lg:mx-0">{copy.noServer}</p>
            </div>
            <NextRaceCard lang={lang} demo={t.hero.demo} stats={t.hero.stats} labels={copy.race} />
          </div>
        </section>

        {/* Series */}
        <section id="series" className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
          <SectionTitle title={t.sections.series.title} text={t.sections.series.text} />
          <SeriesTabs label={t.sections.series.title} tabs={seriesTabs} />
          <p className="mt-8 text-center">
            <Link href={href('/series')} className="inline-flex min-h-11 items-center text-sm text-red-400 hover:text-red-300">{copy.seriesMore}</Link>
          </p>
        </section>

        {/* Features */}
        <section id="features" className="border-y border-white/[0.08] bg-white/[0.018]">
          <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
            <SectionTitle title={t.sections.features.title} text={t.sections.features.text} />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {t.features.map((f, index) => (
                <div key={f.title} className="surface-card surface-card-hover group flex flex-col p-6">
                  <span aria-hidden className="mb-5 block h-1 w-10 rounded-full bg-brand transition-all duration-200 group-hover:w-16" />
                  <p className="font-bold text-zinc-100">{f.title}</p>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-400">{f.text}</p>
                  {FEATURE_COMMANDS[index] && (
                    <code className="mt-5 self-start rounded-lg border border-brand/20 bg-brand/10 px-2.5 py-1.5 font-mono text-sm text-red-200">{lang === 'pl' ? FEATURE_COMMANDS[index].replace('/raceweek set', '/raceweek ustaw') : FEATURE_COMMANDS[index]}</code>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Commands */}
        <section id="commands" className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
          <SectionTitle title={t.sections.commands.title} text={t.sections.commands.text} />
          <CommandsFilter label={copy.filterLabel} filters={copy.filters} commands={t.commands} />
          <p className="mt-4 text-center text-sm">
            <Link href={href('/commands')} className="inline-flex min-h-11 items-center text-red-400 hover:text-red-300">{t.commandsMore}</Link>
          </p>
        </section>

        {/* Setup steps */}
        <section className="border-y border-white/10 bg-panel/40">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
            <SectionTitle title={t.sections.setup.title} />
            <div className="grid gap-4 md:grid-cols-3">
              {t.steps.map((s) => (
                <div key={s.n} className="surface-card surface-card-hover relative overflow-hidden p-6">
                  <span aria-hidden className="absolute right-5 top-4 font-display text-7xl font-bold text-white/[0.035]">{s.n}</span>
                  <p className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-brand text-lg font-extrabold">{s.n}</p>
                  <p className="mt-4 font-bold">{s.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">{s.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          {/* Heading and a way out on the left, one list of questions on the right; stacks on small screens. */}
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-14">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <h2 className="section-heading text-balance">{t.sections.faq.title}</h2>
              <p className="mt-4 max-w-md leading-relaxed text-zinc-400">{t.sections.faq.text}</p>
              <div className="mt-8 hidden border-t border-white/[0.08] pt-6 lg:block">
                <p className="font-display font-bold text-white">{t.sections.faq.more}</p>
                <p className="mt-1 text-sm leading-relaxed text-zinc-400">{t.sections.faq.moreText}</p>
                <a href="#contact" className="btn-secondary mt-4">{t.sections.faq.moreCta}</a>
              </div>
            </div>

            <div className="surface-card min-w-0 divide-y divide-white/[0.08]">
              {t.faq.map((f) => (
                <details key={f.q} className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 px-5 py-5 font-semibold text-zinc-100 transition-colors hover:text-white focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white/60 sm:px-6 [&::-webkit-details-marker]:hidden">
                    <span className="min-w-0">{f.q}</span>
                    <svg aria-hidden="true" viewBox="0 0 20 20" className="h-5 w-5 shrink-0 text-red-400 transition-transform duration-200 ease-out group-open:rotate-45">
                      <path d="M10 4v12M4 10h12" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
                    </svg>
                  </summary>
                  <div className="px-5 pb-6 sm:px-6">
                    <p className="max-w-[62ch] leading-relaxed text-zinc-400">{f.a}</p>
                    {f.sources && (
                      <dl className="mt-4 grid gap-x-6 gap-y-3 text-sm sm:grid-cols-[10.5rem_minmax(0,1fr)]">
                        {f.sources.map(([series, source]) => (
                          <div key={series} className="contents">
                            <dt className="font-semibold text-zinc-200">{series}</dt>
                            <dd className="-mt-2 leading-relaxed text-zinc-400 sm:mt-0">{source}</dd>
                          </div>
                        ))}
                      </dl>
                    )}
                    {f.contactLink && (
                      <a href="#contact" className="mt-3 inline-flex font-semibold text-red-400 underline decoration-red-400/30 underline-offset-4 transition hover:decoration-red-400">
                        {f.contactLink}
                      </a>
                    )}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="border-t border-white/[0.08] bg-white/[0.018]">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
            <SectionTitle title={t.contact.title} text={t.contact.text} />
            {/* One panel, two halves: reaching me directly on the left, the community and backing the project on the right. */}
            <div className="surface-card grid min-w-0 divide-y divide-white/[0.08] lg:grid-cols-2 lg:divide-x lg:divide-y-0">
              <div className="flex min-w-0 flex-col p-6 sm:p-8">
                <h3 className="font-display text-xl font-bold text-white">{t.contact.ideasTitle}</h3>
                <p className="mt-2 max-w-[34rem] leading-relaxed text-zinc-400">{t.contact.ideasText}</p>
                <dl className="mt-6 divide-y divide-white/[0.08] border-y border-white/[0.08]">
                  <div className="flex min-w-0 flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-4">
                    <dt className="text-sm text-zinc-400">
                      <span className="font-semibold text-zinc-200">{t.contact.discordLabel}</span> · {t.contact.discordNote}
                    </dt>
                    <dd className="font-display text-lg font-bold text-white">kaseyowski</dd>
                  </div>
                  <div className="flex min-w-0 flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-4">
                    <dt className="text-sm text-zinc-400">
                      <span className="font-semibold text-zinc-200">{t.contact.emailLabel}</span> · {t.contact.emailNote}
                    </dt>
                    <dd className="min-w-0">
                      <a href="mailto:kaseyowski@proton.me" className="break-all font-display text-lg font-bold text-white underline decoration-white/25 underline-offset-4 transition hover:decoration-brand">
                        kaseyowski@proton.me
                      </a>
                    </dd>
                  </div>
                </dl>
                <a href={`mailto:kaseyowski@proton.me?subject=${encodeURIComponent(t.contact.ideasSubject)}`} className="btn-secondary mt-6 self-start">
                  {t.contact.ideasCta}
                </a>
              </div>

              <div className="flex min-w-0 flex-col divide-y divide-white/[0.08]">
                <div id="discord-support" className="p-6 sm:p-8">
                  <h3 className="font-display text-xl font-bold text-white">{t.discordSupport.title}</h3>
                  <p className="mt-2 max-w-[34rem] leading-relaxed text-zinc-400">{t.discordSupport.text}</p>
                  <a href={INVITE_URL} target="_blank" rel="noopener noreferrer" className="btn-discord mt-5">
                    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 fill-current">
                      <path d="M19.4 5.7A18.3 18.3 0 0 0 15 4.3l-.6 1.2a16.8 16.8 0 0 0-4.8 0L9 4.3a18.3 18.3 0 0 0-4.4 1.4C1.8 9.8 1 13.8 1.4 17.8a18.5 18.5 0 0 0 5.4 2.7l1.2-2a11.8 11.8 0 0 1-1.9-.9l.5-.4a13.2 13.2 0 0 0 10.8 0l.5.4a11.8 11.8 0 0 1-1.9.9l1.2 2a18.5 18.5 0 0 0 5.4-2.7c.5-4.6-.8-8.6-3.2-12.1ZM8.7 15.4c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2Zm6.6 0c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2Z" />
                    </svg>
                    {t.discordSupport.cta}
                  </a>
                </div>
                <div id="support" className="p-6 sm:p-8">
                  <h3 className="font-display text-xl font-bold text-white">{t.support.title}</h3>
                  <p className="mt-2 max-w-[34rem] leading-relaxed text-zinc-400">{t.support.text}</p>
                  {/* Suppi serves supporters in Poland, Buy Me a Coffee everyone else; the visitor's likely option comes first. */}
                  <div className="mt-5 flex flex-col gap-4 sm:flex-row">
                    {supportOptions.map((option) => (
                      <div key={option.href} className="flex flex-col gap-2">
                        <a href={option.href} target="_blank" rel="noopener noreferrer" className={`${option.primary ? 'btn-primary' : 'btn-secondary'} w-full sm:w-auto`}>
                          {option.cta}
                        </a>
                        <span className="text-sm text-zinc-400">{option.note}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Recommended */}
        <section id="recommended" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <SectionTitle title={t.recommended.title} />
          <a
            href="https://lmu.boci3k.pl/"
            target="_blank"
            rel="noopener noreferrer"
            className="surface-card surface-card-hover group block p-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand sm:p-8"
          >
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-8">
              <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-black/30 p-3 sm:h-28 sm:w-28">
                <Image src={asset('/broadcassst-control-logo.png')} alt={t.recommended.logoAlt} width={256} height={256} className="h-full w-full rounded-xl object-contain" />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="font-display text-xl font-extrabold text-white sm:text-2xl">Broadcassst Control</h3>
                <p className="mt-3 max-w-xl leading-relaxed text-zinc-400">{t.recommended.text}</p>
                <span className="mt-5 inline-flex items-center gap-2 font-semibold text-red-400 transition-[gap] group-hover:gap-3">
                  {t.recommended.cta}<span aria-hidden>→</span>
                </span>
              </div>
            </div>
          </a>
        </section>

        <FinalCTA lang={lang} />
      </main>
      <Footer lang={lang} />
    </div>
  );
}
