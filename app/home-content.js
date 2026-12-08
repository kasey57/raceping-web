'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Navbar from './Navbar';
import Footer from './Footer';
import FinalCTA from './FinalCTA';
import { useLang } from './LanguageProvider';
import { BMC_URL, INVITE_URL, SUPPI_URL, localizedPath } from './site';
import buildStats from '../stats.json';
import { SeriesTile, seriesGroups } from './series-tiles';

// Underline tabs with a count per series group. Every panel is rendered (inactive ones are hidden),
// so the static HTML still lists all series; arrow keys, Home and End move between tabs.
function SeriesTabs({ t }) {
  const [active, setActive] = useState(0);
  const [moreRight, setMoreRight] = useState(false);
  const scrollerRef = useRef(null);
  const groups = seriesGroups(t);


  // Fade the right edge only while more tabs are hidden off-screen.
  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return undefined;
    const update = () => setMoreRight(scroller.scrollLeft + scroller.clientWidth < scroller.scrollWidth - 1);
    update();
    scroller.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      scroller.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  function focusTab(index) {
    const next = (index + groups.length) % groups.length;
    setActive(next);
    document.getElementById(`series-tab-${groups[next].key}`)?.focus();
  }

  function onKeyDown(event, index) {
    const moves = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: groups.length - 1 };
    if (!(event.key in moves)) return;
    event.preventDefault();
    focusTab(moves[event.key]);
  }

  return (
    <div>
      <div ref={scrollerRef} className={`series-tabs overflow-x-auto overflow-y-hidden border-b border-white/10 ${moreRight ? 'series-tabs--more' : ''}`}>
        <div role="tablist" aria-label={t.sections.series.title} className="flex w-max gap-6 sm:gap-8">
          {groups.map((group, index) => {
            const selected = index === active;
            return (
              <button
                key={group.key}
                type="button"
                role="tab"
                id={`series-tab-${group.key}`}
                aria-controls={`series-panel-${group.key}`}
                aria-selected={selected}
                tabIndex={selected ? 0 : -1}
                onClick={(event) => {
                  setActive(index);
                  event.currentTarget.scrollIntoView({ block: 'nearest', inline: 'nearest' });
                }}
                onKeyDown={(event) => onKeyDown(event, index)}
                className={`group -mb-px flex min-h-12 shrink-0 items-center gap-2.5 border-b-2 px-0.5 pb-3 pt-2 font-display text-base font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-400 ${selected ? 'border-red-500 text-white' : 'border-transparent text-zinc-400 hover:border-white/25 hover:text-zinc-100'}`}
              >
                {t.seriesPage.groupNames[group.key]}
                <span className={`rounded-full px-2 py-0.5 font-sans text-xs font-semibold tabular-nums ${selected ? 'bg-red-500/15 text-red-300' : 'bg-white/[0.06] text-zinc-300'}`}>
                  {group.series.length}
                </span>
              </button>
            );
          })}
        </div>
      </div>
      {groups.map((group, index) => (
        <div
          key={group.key}
          role="tabpanel"
          id={`series-panel-${group.key}`}
          aria-labelledby={`series-tab-${group.key}`}
          tabIndex={0}
          hidden={index !== active}
          className="pt-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-400"
        >
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {group.series.map((series) => (
              <SeriesTile key={series.code} series={series} short={t.seriesShort[series.code]} />
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function SectionTitle({ title, text }) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center">
      <h2 className="section-heading">{title}</h2>
      {text && <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">{text}</p>}
    </div>
  );
}

function formatWeekendRange(startDate, endDate, lang) {
  const start = new Date(`${startDate}T00:00:00Z`);
  const end = new Date(`${endDate}T00:00:00Z`);
  const formatter = new Intl.DateTimeFormat(lang === 'pl' ? 'pl-PL' : 'en-US', {
    day: 'numeric',
    month: 'short',
    timeZone: 'UTC',
  });

  return typeof formatter.formatRange === 'function'
    ? formatter.formatRange(start, end)
    : `${formatter.format(start)} – ${formatter.format(end)}`;
}

function getNextRaceName(race, lang) {
  if (lang === 'pl' && race.Circuit?.Location?.country === 'Mexico') {
    return 'Grand Prix Meksyku';
  }

  return race.raceName;
}

function getNextRaceDetail(race, lang, t) {
  const startDate = race.FirstPractice?.date || race.date;
  const location = race.Circuit?.Location?.locality || race.Circuit?.Location?.country;
  const circuit = race.Circuit?.circuitName;
  const parts = [formatWeekendRange(startDate, race.date, lang), location, circuit]
    .filter(Boolean);

  return parts.join(' · ');
}

async function fetchJolpicaNextRace() {
  try {
    const response = await fetch('https://api.jolpi.ca/ergast/f1/current/next.json?limit=1');
    if (!response.ok) return null;
    const data = await response.json();
    const race = data?.MRData?.RaceTable?.Races?.[0];
    return race?.raceName && race?.date ? race : null;
  } catch {
    return null;
  }
}

const SPORTSTIMES_URL = 'https://raw.githubusercontent.com/sportstimes/f1/main/_db/f1';

function toSession(iso) {
  return iso ? { date: iso.slice(0, 10), time: iso.slice(11) } : undefined;
}

// Next race from the Sportstimes open calendar, mapped to the Jolpica race shape used by the hero card.
async function fetchSportstimesNextRace() {
  const now = Date.now();
  const year = new Date().getUTCFullYear();
  for (const season of [year, year + 1]) {
    try {
      const response = await fetch(`${SPORTSTIMES_URL}/${season}.json`);
      if (!response.ok) continue;
      const data = await response.json();
      const race = (data?.races || []).find((item) => item?.sessions?.gp && new Date(item.sessions.gp).getTime() > now);
      if (!race) continue;
      const { sessions } = race;
      return {
        raceName: /grand prix/i.test(race.name) ? race.name : `${race.name} Grand Prix`,
        ...toSession(sessions.gp),
        FirstPractice: toSession(sessions.fp1),
        SprintQualifying: toSession(sessions.sprintQualifying),
        Sprint: toSession(sessions.sprint),
        Qualifying: toSession(sessions.qualifying),
        Circuit: { Location: { locality: race.location } },
        provisional: Boolean(race.tbc),
      };
    } catch {
      // Try the next season, then keep the example preview.
    }
  }
  return null;
}

// Key sessions of the next F1 weekend that have a start time, in weekend order.
const WEEKEND_SESSIONS = [
  { field: 'SprintQualifying', en: 'Sprint Qualifying', pl: 'Kwalifikacje do sprintu' },
  { field: 'SprintShootout', en: 'Sprint Qualifying', pl: 'Kwalifikacje do sprintu' },
  { field: 'Sprint', en: 'Sprint', pl: 'Sprint' },
  { field: 'Qualifying', en: 'Qualifying', pl: 'Kwalifikacje' },
  { field: null, en: 'Race', pl: 'Wyścig' },
];

function getWeekendSessions(race, lang) {
  const formatter = new Intl.DateTimeFormat(lang === 'pl' ? 'pl-PL' : 'en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });

  return WEEKEND_SESSIONS.map((session) => {
    const source = session.field ? race[session.field] : race;
    if (!source?.date || !source?.time) return null;
    const start = new Date(`${source.date}T${source.time}`);
    if (Number.isNaN(start.getTime())) return null;
    return { label: session[lang] || session.en, start, when: formatter.format(start) };
  }).filter(Boolean);
}

// Commands shown on the feature cards, in the same order as `t.features` (null = no chip).
const FEATURE_COMMANDS = ['/remindme', '/channel add', '/info', '/result', '/calendar', '/raceweek set', null, null, '/timezone'];

// Ticking countdown to an ISO start time; null until mounted, when no start time is known or after it passes.
function useCountdown(startIso) {
  const [now, setNow] = useState(null);

  useEffect(() => {
    if (!startIso) return undefined;
    setNow(Date.now());
    const interval = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(interval);
  }, [startIso]);

  if (!startIso || now === null) return null;
  const diff = new Date(startIso).getTime() - now;
  if (!Number.isFinite(diff) || diff <= 0) return null;
  const total = Math.floor(diff / 1000);
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  };
}

export default function Home() {
  const { t, lang } = useLang();
  const href = (path) => localizedPath(path, lang);
  const [liveStats, setLiveStats] = useState(buildStats);
  const [nextRace, setNextRace] = useState(null);
  const [commandFilter, setCommandFilter] = useState(0);
  const countdown = useCountdown(nextRace?.date && nextRace?.time ? `${nextRace.date}T${nextRace.time}` : null);
  const countdownUnits = lang === 'pl' ? ['dni', 'godz.', 'min', 's'] : ['days', 'hrs', 'min', 'sec'];
  const weekendSessions = nextRace ? getWeekendSessions(nextRace, lang) : [];
  const [clockNow, setClockNow] = useState(null);
  const [viewerZone, setViewerZone] = useState('');

  // Visitor's timezone and a minute clock for marking finished sessions; client-only to keep hydration stable.
  useEffect(() => {
    setViewerZone(Intl.DateTimeFormat().resolvedOptions().timeZone || '');
    setClockNow(Date.now());
    const interval = setInterval(() => setClockNow(Date.now()), 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    let active = true;
    const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

    async function refreshStats() {
      try {
        const response = await fetch(`${basePath}/stats.json?refresh=${Date.now()}`, { cache: 'no-store' });
        if (!response.ok) return;
        const data = await response.json();
        if (!Number.isFinite(data.guilds) || !Number.isFinite(data.users)) return;
        if (active) setLiveStats(data);
      } catch {
        // Keep the build-time values visible when the stats asset is unavailable.
      }
    }

    refreshStats();
    const interval = setInterval(refreshStats, 15 * 60 * 1000);
    return () => {
      active = false;
      clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    let active = true;

    async function refreshNextRace() {
      // Jolpica first; Sportstimes only when Jolpica fails or has no upcoming race (e.g. between seasons).
      const race = await fetchJolpicaNextRace() || await fetchSportstimesNextRace();
      if (race && active) setNextRace(race);
    }

    refreshNextRace();
    const interval = setInterval(refreshNextRace, 6 * 60 * 60 * 1000);
    return () => {
      active = false;
      clearInterval(interval);
    };
  }, []);

  function statLabel(s) {
    if (s.label) return s.label;
    const n = Number(s.count);
    if (lang === 'pl') {
      if (n === 1) return s.one;
      const d10 = n % 10, d100 = n % 100;
      if (d10 >= 2 && d10 <= 4 && (d100 < 12 || d100 > 14)) return s.few;
      return s.many;
    }
    return n === 1 ? s.one : s.other;
  }

  const numberLocale = lang === 'pl' ? 'pl-PL' : 'en-US';
  const stats = t.hero.stats.map((stat) => {
    if (!stat.key || !liveStats || !Number.isFinite(liveStats[stat.key])) return stat;
    const count = liveStats[stat.key];
    return { ...stat, count, value: count.toLocaleString(numberLocale) };
  });

  return (
    <div className="min-h-screen">
      <Navbar />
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
          <a
            href={INVITE_URL}
            className="btn-primary"
          >
            {t.hero.ctaPrimary}
          </a>
          <a
            href="#commands"
            className="btn-secondary"
          >
            {t.hero.ctaSecondary}
          </a>
        </div>
        <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-zinc-400 lg:mx-0">
          {lang === 'pl' ? 'Nie masz serwera? Dodaj RacePing jako aplikację i używaj komend w wiadomościach prywatnych.' : 'No Discord server? Add RacePing as an app and use its commands in your DMs.'}
        </p>
        </div>
        <div>
        <div className="surface-card hero-in mx-auto max-w-2xl overflow-hidden text-left shadow-2xl shadow-black/50 lg:mx-0" style={{ '--d': '260ms' }}>
          <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-2.5 text-xs text-zinc-400">
            <span className="h-2.5 w-2.5 rounded-full bg-brand/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="ml-2">Discord — #race-weekend</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-3">
            <span className="rounded bg-black/60 px-2 py-1 font-mono text-sm text-red-300">/next F1</span>
            <span className="h-5 w-px animate-pulse bg-brand" />
            <span className="text-sm text-zinc-400">/next · schedule · result · standings</span>
          </div>
          <div className="border-t border-white/10 bg-carbon/60 p-4 sm:p-5">
            <p className="mb-2 text-xs uppercase tracking-wide text-zinc-400">{nextRace ? (lang === 'pl' ? 'Najbliższy weekend' : 'Next race weekend') : t.hero.demo.label}</p>
            <p className="font-bold text-white">{nextRace ? getNextRaceName(nextRace, lang) : t.hero.demo.raceName} <span className="ml-2 rounded bg-brand/15 px-2 py-0.5 text-xs font-semibold text-red-300">F1</span></p>
            <p className="mt-1 text-sm text-zinc-400">{nextRace ? getNextRaceDetail(nextRace, lang, t) : t.hero.demo.detail}</p>
            {countdown && (
              <div role="timer" aria-label={lang === 'pl' ? 'Czas do startu wyścigu' : 'Time until the race starts'} className="mt-4 grid grid-cols-4 gap-2">
                {[countdown.days, countdown.hours, countdown.minutes, countdown.seconds].map((value, index) => (
                  <div key={countdownUnits[index]} className="rounded-lg border border-white/10 bg-white/[0.04] px-2 py-2.5 text-center">
                    <p className="font-display text-2xl font-extrabold tabular-nums text-white sm:text-3xl">{String(value).padStart(2, '0')}</p>
                    <p className="mt-0.5 text-xs text-zinc-400">{countdownUnits[index]}</p>
                  </div>
                ))}
              </div>
            )}
            {weekendSessions.length > 0 ? (
              <>
                <ul className="mt-4 divide-y divide-white/[0.07] border-y border-white/[0.07]">
                  {weekendSessions.map((session) => {
                    const done = clockNow !== null && session.start.getTime() <= clockNow;
                    return (
                      <li key={session.label} className="flex items-baseline justify-between gap-4 py-2 text-sm">
                        <span className={done ? 'text-zinc-400' : 'font-semibold text-zinc-100'}>{session.label}</span>
                        <span className={`font-mono text-[13px] ${done ? 'text-zinc-400 line-through' : 'text-zinc-200'}`}>{session.when}</span>
                      </li>
                    );
                  })}
                </ul>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-400">
                  <span>
                    {lang === 'pl' ? 'Godziny w Twojej strefie' : 'Times in your timezone'}{viewerZone ? ` (${viewerZone})` : ''}
                    {nextRace?.provisional && (lang === 'pl' ? ' · wstępne' : ' · provisional')}
                  </span>
                  <span className="rounded-full bg-brand/15 px-3 py-1 font-mono font-semibold text-red-300">/remindme F1</span>
                </div>
              </>
            ) : (
              <div className="mt-4 flex flex-wrap gap-2 text-xs">
                <span className="rounded-full bg-white/10 px-3 py-1 text-zinc-300">{t.hero.demo.qualifying}</span>
                <span className="rounded-full bg-white/10 px-3 py-1 text-zinc-300">{t.hero.demo.race}</span>
                <span className="rounded-full bg-brand/15 px-3 py-1 font-mono font-semibold text-red-300">/remindme F1</span>
              </div>
            )}
          </div>
        </div>
        <dl className="mx-auto mt-6 grid max-w-2xl grid-cols-2 gap-y-5 sm:grid-cols-4 lg:mx-0">
          {stats.map((s, i) => (
            <div key={i} className="flex flex-col-reverse px-3 text-center sm:border-l sm:border-white/10 sm:first:border-l-0">
              <dt className="mt-1 text-xs leading-snug text-zinc-400">{statLabel(s)}</dt>
              <dd className="font-display text-2xl font-extrabold tabular-nums text-white sm:text-3xl">{s.value}</dd>
            </div>
          ))}
        </dl>
        </div>
        </div>
      </section>

      {/* Series */}
      <section id="series" className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <SectionTitle
          title={t.sections.series.title}
          text={t.sections.series.text}
        />
        <SeriesTabs t={t} />
        <p className="mt-12 text-center">
          <Link href={href('/series')} className="inline-flex min-h-11 items-center text-sm text-red-400 hover:text-red-300">{lang === 'pl' ? 'Wszystkie serie ze szczegółami →' : 'Every series in detail →'}</Link>
        </p>
      </section>

      {/* Features */}
      <section id="features" className="border-y border-white/[0.08] bg-white/[0.018]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
          <SectionTitle
            title={t.sections.features.title}
            text={t.sections.features.text}
          />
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
        <SectionTitle
          title={t.sections.commands.title}
          text={t.sections.commands.text}
        />
        <div className="mb-6 flex flex-wrap justify-center gap-2" role="group" aria-label={lang === 'pl' ? 'Filtruj komendy' : 'Filter commands'}>
          {[
            [lang === 'pl' ? 'Wszystkie' : 'All', () => true],
            [lang === 'pl' ? 'Weekend wyścigowy' : 'Race weekend', ([cmd]) => /next|calendar|schedule|today|raceweek/.test(cmd)],
            [lang === 'pl' ? 'Wyniki' : 'Results', ([cmd]) => /result|last|standings/.test(cmd)],
            [lang === 'pl' ? 'Ustawienia i przypomnienia' : 'Settings & reminders', ([cmd]) => /remind|timezone|setup|lang/.test(cmd)],
          ].map(([label, matches], index) => (
            <button key={label} type="button" onClick={() => setCommandFilter(index)} aria-pressed={commandFilter === index} className={`min-h-11 rounded-full border px-4 py-2 text-sm font-medium transition ${commandFilter === index ? 'border-brand/40 bg-brand/15 text-red-200' : 'border-white/10 bg-white/[0.03] text-zinc-400 hover:border-white/20 hover:text-white'}`}>
              {label}
            </button>
          ))}
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {t.commands.filter((command) => {
            const predicates = [() => true, ([cmd]) => /next|calendar|schedule|today|raceweek/.test(cmd), ([cmd]) => /result|last|standings/.test(cmd), ([cmd]) => /remind|timezone|setup|lang/.test(cmd)];
            return predicates[commandFilter](command);
          }).map(([cmd, desc]) => (
            <div
              key={cmd}
              className="surface-card flex items-center justify-between gap-4 px-4 py-4 transition hover:border-white/20 sm:px-5"
            >
              <code className="shrink-0 rounded-lg border border-brand/20 bg-brand/10 px-2.5 py-1.5 font-mono text-sm text-red-200">{cmd}</code>
              <span className="text-right text-sm leading-relaxed text-zinc-400">{desc}</span>
            </div>
          ))}
        </div>
        <p className="mt-4 text-center text-sm">
          <Link href={href('/commands')} className="inline-flex min-h-11 items-center text-red-400 hover:text-red-300">{t.commandsMore}</Link>
        </p>
      </section>

      {/* Setup steps */}
      <section className="border-y border-white/10 bg-panel/40">
        <div className="mx-auto max-w-7xl px-4 py-16">
          <SectionTitle title={t.sections.setup.title} />
          <div className="grid gap-4 md:grid-cols-3">
            {t.steps.map((s) => (
              <div key={s.n} className="surface-card surface-card-hover relative overflow-hidden p-6">
                <span aria-hidden className="absolute right-5 top-4 font-display text-7xl font-bold text-white/[0.035]">{s.n}</span>
                <p className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-brand text-lg font-extrabold">
                  {s.n}
                </p>
                <p className="mt-4 font-bold">{s.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-4xl px-4 py-20 sm:px-6">
        <SectionTitle title={t.sections.faq.title} />
        <div className="space-y-3">
          {t.faq.map((f) => (
            <details key={f.q} className="group surface-card px-5 py-4 transition open:border-white/20 open:bg-panel/90">
              <summary className="cursor-pointer list-none font-semibold marker:text-brand [&::-webkit-details-marker]:hidden"><span className="mr-3 text-brand">+</span>{f.q}</summary>
              <p className="mt-3 pl-6 text-sm leading-relaxed text-zinc-400">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="border-t border-white/[0.08] bg-white/[0.018]">
        <div className="mx-auto max-w-4xl px-4 py-20 sm:px-6">
          <SectionTitle
            title={t.contact.title}
            text={t.contact.text}
          />
          <div className="grid min-w-0 gap-4 sm:grid-cols-2">
            <div className="surface-card min-w-0 p-5 text-center transition hover:border-white/20 sm:p-6">
              <p className="text-sm font-semibold uppercase tracking-widest text-zinc-400">{t.contact.discordLabel}</p>
              <p className="mt-2 font-display text-2xl font-bold">kaseyowski</p>
              <p className="mt-1 text-sm text-zinc-400">{t.contact.discordNote}</p>
            </div>
            <a
              href="mailto:kaseyowski@proton.me"
              className="surface-card block min-w-0 p-5 text-center transition hover:border-brand/50 sm:p-6"
            >
              <p className="text-sm font-semibold uppercase tracking-widest text-zinc-400">{t.contact.emailLabel}</p>
              <p className="mt-2 break-all font-display text-xl font-bold sm:text-2xl">kaseyowski@proton.me</p>
              <p className="mt-1 text-sm text-zinc-400">{t.contact.emailNote}</p>
            </a>
          </div>
        </div>
      </section>

      {/* Support */}
      <section id="discord-support" className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="surface-card flex flex-col items-center p-6 text-center sm:p-10">
            <h2 className="font-display text-2xl font-extrabold sm:text-3xl">{t.discordSupport.title}</h2>
            <p className="mx-auto mt-3 max-w-xl flex-1 text-zinc-400">{t.discordSupport.text}</p>
            <a
              href={INVITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-discord mt-8 px-8"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 fill-current">
                <path d="M19.4 5.7A18.3 18.3 0 0 0 15 4.3l-.6 1.2a16.8 16.8 0 0 0-4.8 0L9 4.3a18.3 18.3 0 0 0-4.4 1.4C1.8 9.8 1 13.8 1.4 17.8a18.5 18.5 0 0 0 5.4 2.7l1.2-2a11.8 11.8 0 0 1-1.9-.9l.5-.4a13.2 13.2 0 0 0 10.8 0l.5.4a11.8 11.8 0 0 1-1.9.9l1.2 2a18.5 18.5 0 0 0 5.4-2.7c.5-4.6-.8-8.6-3.2-12.1ZM8.7 15.4c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2Zm6.6 0c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2Z" />
              </svg>
              {t.discordSupport.cta}
            </a>
          </div>
          <div id="support" className="surface-card flex flex-col items-center p-6 text-center sm:p-10">
            <h2 className="font-display text-2xl font-extrabold sm:text-3xl">{t.support.title}</h2>
            <p className="mx-auto mt-3 max-w-xl flex-1 text-zinc-400">{t.support.text}</p>
            {/* Suppi serves supporters in Poland, Buy Me a Coffee everyone else; the visitor's likely option comes first. */}
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
              {[
                { href: SUPPI_URL, cta: t.support.cta, note: t.support.ctaNote, primary: lang === 'pl' },
                { href: BMC_URL, cta: t.support.bmcCta, note: t.support.bmcNote, primary: lang !== 'pl' },
              ].sort((a, b) => b.primary - a.primary).map((option) => (
                <div key={option.href} className="flex flex-col items-center gap-2">
                  <a
                    href={option.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${option.primary ? 'btn-primary' : 'btn-secondary'} w-full px-8 sm:w-auto`}
                  >
                    {option.cta}
                  </a>
                  <span className="text-sm text-zinc-400">{option.note}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Recommended */}
      <section id="recommended" className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <SectionTitle title={t.recommended.title} />
        <a
          href="https://lmu.boci3k.pl/"
          target="_blank"
          rel="noopener noreferrer"
          className="surface-card surface-card-hover group relative block overflow-hidden p-6 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand sm:p-8"
        >          <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-8">
            <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-black/30 p-3 sm:h-28 sm:w-28">
              <img src="/broadcassst-control-logo.png" alt={t.recommended.logoAlt} className="h-full w-full rounded-xl object-contain" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="font-display text-xl font-extrabold text-white sm:text-2xl">Broadcassst Control</h3>
              </div>
              <p className="mt-3 max-w-xl leading-relaxed text-zinc-400">{t.recommended.text}</p>
              <div className="mt-5">
          <span className="mt-5 inline-flex items-center gap-2 font-semibold text-red-400 transition group-hover:gap-3">
            {t.recommended.cta}<span aria-hidden>→</span>
          </span>
              </div>
            </div>
          </div>
        </a>
      </section>

      {/* Final CTA */}
      <FinalCTA />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
