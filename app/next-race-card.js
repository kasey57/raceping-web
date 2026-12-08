'use client';

import { useEffect, useState } from 'react';
import buildStats from '../stats.json';

// Hero right column: the live next-race card and the bot stats. Strings arrive as props for the current language only.

function formatWeekendRange(startDate, endDate, locale) {
  const start = new Date(`${startDate}T00:00:00Z`);
  const end = new Date(`${endDate}T00:00:00Z`);
  const formatter = new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'short', timeZone: 'UTC' });

  return typeof formatter.formatRange === 'function'
    ? formatter.formatRange(start, end)
    : `${formatter.format(start)} – ${formatter.format(end)}`;
}

function getNextRaceName(race, lang) {
  if (lang === 'pl' && race.Circuit?.Location?.country === 'Mexico') return 'Grand Prix Meksyku';
  return race.raceName;
}

function getNextRaceDetail(race, locale) {
  const startDate = race.FirstPractice?.date || race.date;
  const location = race.Circuit?.Location?.locality || race.Circuit?.Location?.country;
  const circuit = race.Circuit?.circuitName;
  return [formatWeekendRange(startDate, race.date, locale), location, circuit].filter(Boolean).join(' · ');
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

// Next race from the Sportstimes open calendar, mapped to the Jolpica race shape used by the card.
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

// Key sessions of the next F1 weekend that have a start time, in weekend order. Labels come from `labels.sessions`.
const WEEKEND_SESSIONS = [
  ['SprintQualifying', 'sprintQualifying'],
  ['SprintShootout', 'sprintQualifying'],
  ['Sprint', 'sprint'],
  ['Qualifying', 'qualifying'],
  [null, 'race'],
];

function getWeekendSessions(race, locale, names) {
  const formatter = new Intl.DateTimeFormat(locale, {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });

  return WEEKEND_SESSIONS.map(([field, key]) => {
    const source = field ? race[field] : race;
    if (!source?.date || !source?.time) return null;
    const start = new Date(`${source.date}T${source.time}`);
    if (Number.isNaN(start.getTime())) return null;
    return { key: field || 'Race', label: names[key], start, when: formatter.format(start) };
  }).filter(Boolean);
}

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

function statLabel(stat, lang) {
  if (stat.label) return stat.label;
  const n = Number(stat.count);
  if (lang === 'pl') {
    if (n === 1) return stat.one;
    const d10 = n % 10;
    const d100 = n % 100;
    if (d10 >= 2 && d10 <= 4 && (d100 < 12 || d100 > 14)) return stat.few;
    return stat.many;
  }
  return n === 1 ? stat.one : stat.other;
}

export default function NextRaceCard({ lang, demo, stats: statDefs, labels }) {
  const locale = lang === 'pl' ? 'pl-PL' : 'en-GB';
  const numberLocale = lang === 'pl' ? 'pl-PL' : 'en-US';
  const [liveStats, setLiveStats] = useState(buildStats);
  const [nextRace, setNextRace] = useState(null);
  const [clockNow, setClockNow] = useState(null);
  const [viewerZone, setViewerZone] = useState('');
  const countdown = useCountdown(nextRace?.date && nextRace?.time ? `${nextRace.date}T${nextRace.time}` : null);
  const weekendSessions = nextRace ? getWeekendSessions(nextRace, locale, labels.sessions) : [];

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

  const stats = statDefs.map((stat) => {
    if (!stat.key || !liveStats || !Number.isFinite(liveStats[stat.key])) return stat;
    const count = liveStats[stat.key];
    return { ...stat, count, value: count.toLocaleString(numberLocale) };
  });

  return (
    <div>
      <div className="surface-card hero-in mx-auto max-w-2xl overflow-hidden text-left shadow-2xl shadow-black/50 lg:mx-0" style={{ '--d': '260ms' }}>
        <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-2.5 text-xs text-zinc-400">
          <span className="h-2.5 w-2.5 rounded-full bg-brand/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="ml-2">Discord · #race-weekend</span>
        </div>
        <div className="flex items-center gap-2 px-4 py-3">
          <span className="rounded bg-black/60 px-2 py-1 font-mono text-sm text-red-300">/next F1</span>
          <span className="h-5 w-px animate-pulse bg-brand" />
          <span className="text-sm text-zinc-400">/next · schedule · result · standings</span>
        </div>
        <div className="border-t border-white/10 bg-carbon/60 p-4 sm:p-5">
          <p className="mb-2 text-xs uppercase tracking-wide text-zinc-400">{nextRace ? labels.nextWeekend : demo.label}</p>
          <p className="font-bold text-white">{nextRace ? getNextRaceName(nextRace, lang) : demo.raceName} <span className="ml-2 rounded bg-brand/15 px-2 py-0.5 text-xs font-semibold text-red-300">F1</span></p>
          <p className="mt-1 text-sm text-zinc-400">{nextRace ? getNextRaceDetail(nextRace, numberLocale) : demo.detail}</p>
          {countdown && (
            <div role="timer" aria-label={labels.timer} className="mt-4 grid grid-cols-4 gap-2">
              {[countdown.days, countdown.hours, countdown.minutes, countdown.seconds].map((value, index) => (
                <div key={labels.units[index]} className="rounded-lg border border-white/10 bg-white/[0.04] px-2 py-2.5 text-center">
                  <p className="font-display text-2xl font-extrabold tabular-nums text-white sm:text-3xl">{String(value).padStart(2, '0')}</p>
                  <p className="mt-0.5 text-xs text-zinc-400">{labels.units[index]}</p>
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
                    <li key={session.key} className="flex items-baseline justify-between gap-4 py-2 text-sm">
                      <span className={done ? 'text-zinc-400' : 'font-semibold text-zinc-100'}>{session.label}</span>
                      <span className={`font-mono text-[13px] ${done ? 'text-zinc-400 line-through' : 'text-zinc-200'}`}>{session.when}</span>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-400">
                <span>
                  {labels.timezone}{viewerZone ? ` (${viewerZone})` : ''}
                  {nextRace?.provisional && ` · ${labels.provisional}`}
                </span>
                <span className="rounded-full bg-brand/15 px-3 py-1 font-mono font-semibold text-red-300">/remindme F1</span>
              </div>
            </>
          ) : (
            <div className="mt-4 flex flex-wrap gap-2 text-xs">
              <span className="rounded-full bg-white/10 px-3 py-1 text-zinc-300">{demo.qualifying}</span>
              <span className="rounded-full bg-white/10 px-3 py-1 text-zinc-300">{demo.race}</span>
              <span className="rounded-full bg-brand/15 px-3 py-1 font-mono font-semibold text-red-300">/remindme F1</span>
            </div>
          )}
        </div>
      </div>
      <dl className="mx-auto mt-6 grid max-w-2xl grid-cols-2 gap-y-5 sm:grid-cols-4 lg:mx-0">
        {stats.map((stat) => (
          <div key={stat.key || stat.value} className="flex flex-col-reverse px-3 text-center sm:border-l sm:border-white/10 sm:first:border-l-0">
            <dt className="mt-1 text-xs leading-snug text-zinc-400">{statLabel(stat, lang)}</dt>
            <dd className="font-display text-2xl font-extrabold tabular-nums text-white sm:text-3xl">{stat.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
