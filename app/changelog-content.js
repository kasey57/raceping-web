import Navbar from './Navbar';
import Footer from './Footer';
import { translations } from './i18n';

// Keep changelog entries in English. Add major updates when they reach production.
// Set `featured: true` on the one entry to highlight; it keeps its place in the timeline.
const entries = [
  {
    date: '2026-12-08',
    featured: true,
    title: 'One /result for every series, plus Indy NXT',
    body: '/result now covers race and endurance results in a single command. Choose the series and, optionally, the season in the command options, then pick the event from a menu and the session with buttons. For endurance series, class buttons appear once you pick a round. /result-endurance has been removed because it is now part of /result. Indy NXT joins as a new supported series: /schedule shows its next race weekend and /standings indynxt shows the drivers’ championship. RacePing now supports 17 series and 19 public slash commands.',
  },
  {
    date: '2026-11-17',
    title: 'Macau World Cup weekend added',
    body: 'A new Macau series covers the FIA FR World Cup, F4 World Cup and GT World Cup weekend at the Macau Grand Prix, 19–22 November 2026. Its sessions appear in /schedule, /calendar, /next, /today and /raceweek, with each session labeled by its championship and shown in your timezone. Race results will follow once a verified source is available.',
  },
  {
    date: '2026-11-14',
    title: 'Today’s sessions and expanded result history',
    body: '/today brings all available sessions scheduled for the current day across the 16 supported series into one view, grouped by championship and event. It follows your personal timezone, or the server timezone when no personal setting is saved, and paginates longer lists. Available fallback sessions are shown when a primary calendar source is incomplete. /result now accepts an optional F1 season year: choose a season, then a completed event and session to browse older results where available. Updated 2026 WEC result references include Barcelona and Monza, with class labels in endurance classifications. RacePing now has 20 public slash commands.',
  },
  {
    date: '2026-10-14',
    title: 'Weekly race schedules and cleaner session views',
    body: 'Members with Manage Server can use /raceweek to post every available session for selected series from Monday through Sunday; the roundup is sent each Monday at the configured time. Choose a channel, optional role ping and publication time in the bot server timezone (UTC by default); 09:00 is the default, and entering 12 means 12:00. Posts follow the server language set with /setup. /channel can also ping an optional role when automatic race results are posted. Calendar titles no longer include series emojis, and full-season calendars separate completed rounds from upcoming ones. Result views use clearer session icons and navigation between sessions under the pagination controls. Standings show rounds completed instead of highlighting the current leader, with a crown for P1 once the season is complete. /next also prefers circuit names and uses “GP” only in Formula 1 race names.',
  },
  {
    date: '2026-10-13',
    title: 'Formula 2 and Formula 3 plus full 2026-season results',
    body: 'RacePing now supports 16 racing series and 18 top-level slash commands. Formula 2 and Formula 3 coverage includes calendars, sprint and feature race results, plus driver and team standings. /result can open any completed 2026 round for F1, F2, F3, WEC, ELMS and IMSA, while the new /result-endurance adds class filtering, WEC-only Hyperpole and Le Mans-only Hyperpole 1/2. /last shows the latest completed result with all endurance classes included. Endurance results use official Al Kamel classifications alongside OpenWEC, and result embeds received cosmetic polish with consistent session headers, podium layout and pagination.',
  },
  {
    date: '2026-10-12',
    title: 'Personal language and timezone settings',
    body: 'Each member can choose English or Polish for server commands with /lang en or /lang pl, check their choice with /lang current, and set a personal timezone with /timezone. Direct messages still follow the Discord client language. Administrators use /setup to choose the default language for shared channel posts.',
  },
  {
    date: '2026-10-12',
    title: 'NASCAR coverage, 14 series and /info',
    body: 'RacePing now supports 14 racing series and 15 top-level slash commands. NASCAR Cup Series, NASCAR O’Reilly Auto Parts Series and NASCAR Craftsman Truck Series coverage includes calendars, schedules, results, standings and reminders. The new /info command summarizes supported series and recent features; /reminders lists active personal reminders.',
  },
  {
    date: '2026-10-11',
    title: 'Formula E, motorcycle racing and IndyCar added',
    body: 'RacePing now covers Formula E, MotoGP, Moto2, Moto3 and IndyCar alongside Formula 1 (F1), FIA World Endurance Championship (FIA WEC), European Le Mans Series (ELMS), Asian Le Mans Series (ALMS), Michelin Le Mans Cup and IMSA. Series shortcuts are available from /next, with calendars, schedules, results and standings where supported.',
  },
  {
    date: '2026-10-11',
    title: 'Complete paginated results in server channels',
    body: 'Channel result posts now include the full classification with pagination instead of a short top-five list. Administrators can turn automatic result posts off in /channel add settings.',
  },
  {
    date: '2026-10-11',
    title: 'Championship standings and result embeds improved',
    body: 'Endurance standings now use championship points for teams and manufacturers where official tables are available. Result embeds put session details first and use a consistent podium layout.',
  },
  {
    date: '2026-10-11',
    title: 'Race-aware bot activity',
    body: 'The bot shows the name of a currently running race as its Watching activity. When no race is underway, it points users to raceping.xyz.',
  },
];

const dateFormatter = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC',
});

// Entries that share a release date, newest first (entries are already ordered).
function groupByDate(list) {
  const groups = [];
  for (const entry of list) {
    const last = groups[groups.length - 1];
    if (last && last.date === entry.date) last.items.push(entry);
    else groups.push({ date: entry.date, items: [entry] });
  }
  return groups;
}

// Highlight slash commands such as /today or /standings indynxt inside release notes.
function renderBody(text) {
  return text.split(/(^|[\s(])(\/[a-z][a-z-]*)/g).map((part, index) => (
    index % 3 === 2
      ? <code key={index} className="whitespace-nowrap rounded-md border border-brand/20 bg-brand/10 px-1.5 py-0.5 font-mono text-[0.85em] text-red-200">{part}</code>
      : part
  ));
}

export default function ChangelogPage() {
  const copy = translations.en.changelog;
  const groups = groupByDate(entries);

  return (
    <div className="min-h-screen">
      <Navbar lang="en" path="/changelog" langToggle={false} />
      <main>
        <div aria-hidden className="h-1 w-full bg-gradient-to-r from-brand via-red-400/70 to-transparent" />
        <div className="mx-auto max-w-5xl px-4 pb-20 pt-14 sm:px-6 sm:pt-20">
          <header className="mb-14 max-w-2xl">
            <h1 className="hero-in font-display text-4xl font-extrabold leading-[1.06] tracking-tight sm:text-6xl">{copy.title}</h1>
            <p className="hero-in mt-5 text-lg leading-relaxed text-zinc-400" style={{ '--d': '90ms' }}>{copy.intro}</p>
          </header>

          {groups.length > 0 ? (
            <ol className="border-t border-white/10">
              {groups.map((group, groupIndex) => (
                <li key={group.date} className="grid gap-x-10 gap-y-3 border-b border-white/10 py-8 sm:grid-cols-[9rem_1fr] sm:py-10">
                  <div className="sm:pt-1">
                    <time dateTime={group.date} className="font-mono text-sm font-medium text-red-400">
                      {dateFormatter.format(new Date(`${group.date}T12:00:00Z`))}
                    </time>
                    {(groupIndex === 0 || group.items.some((entry) => entry.featured)) && (
                      <div className="mt-2 flex flex-wrap gap-2 sm:flex-col sm:items-start">
                        {groupIndex === 0 && (
                          <p className="rounded-full bg-brand/15 px-2.5 py-0.5 text-xs font-semibold text-red-300">Latest</p>
                        )}
                        {group.items.some((entry) => entry.featured) && (
                          <p className="inline-flex items-center gap-1.5 rounded-full border border-brand/40 px-2.5 py-0.5 text-xs font-semibold text-red-200">
                            <svg aria-hidden="true" viewBox="0 0 20 20" className="h-3 w-3 fill-current">
                              <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9L10 1.5z" />
                            </svg>
                            Featured
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                  <div className="space-y-8">
                    {group.items.map((entry) => (entry.featured ? (
                      <article key={entry.title} className="rounded-2xl border border-brand/35 bg-brand/[0.07] p-6 sm:p-8">
                        <h2 className="max-w-[36rem] font-display text-2xl font-extrabold leading-tight text-white sm:text-3xl">{entry.title}</h2>
                        <p className="mt-4 max-w-[38rem] text-[1.0625rem] leading-relaxed text-zinc-200">{renderBody(entry.body)}</p>
                      </article>
                    ) : (
                      <article key={entry.title} className="max-w-[36rem]">
                        <h2 className="font-display text-xl font-bold text-zinc-100 sm:text-2xl">{entry.title}</h2>
                        <p className="mt-3 leading-relaxed text-zinc-300">{renderBody(entry.body)}</p>
                      </article>
                    )))}
                  </div>
                </li>
              ))}
            </ol>
          ) : (
            <p className="border-y border-white/10 py-8 text-zinc-400">{copy.empty}</p>
          )}
        </div>
      </main>
      <Footer lang="en" />
    </div>
  );
}
