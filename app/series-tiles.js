// Shared series grouping and tile used by the home series tabs and the /series page.

export const SERIES_GROUPS = [
  { key: 'formula', codes: ['F1', 'FE', 'INDYCAR'] },
  { key: 'feeder', codes: ['F2', 'F3', 'INDY NXT'] },
  { key: 'endurance', codes: ['FIA WEC', 'ELMS', 'ALMS', 'LMC', 'IMSA'] },
  { key: 'motorcycles', codes: ['MOTOGP', 'MOTO2', 'MOTO3'] },
  { key: 'nascar', codes: ['NASCAR', 'O’REILLY', 'TRUCK'] },
];

// Real bot commands per series (subcommand names match the bot's SUPPORTED_SERIES; they are not localized).
const nextAndStandings = (next, standings = next) => [`/next ${next}`, `/standings ${standings}`];
export const SERIES_COMMANDS = {
  F1: nextAndStandings('f1'),
  FE: nextAndStandings('formulae'),
  INDYCAR: nextAndStandings('indycar'),
  F2: nextAndStandings('f2'),
  F3: nextAndStandings('f3'),
  'INDY NXT': nextAndStandings('indynxt'),
  'FIA WEC': nextAndStandings('wec', 'endurance'),
  ELMS: nextAndStandings('elms', 'endurance'),
  ALMS: nextAndStandings('alms', 'endurance'),
  LMC: nextAndStandings('lmc', 'endurance'),
  IMSA: nextAndStandings('imsa', 'endurance'),
  MOTOGP: nextAndStandings('motogp'),
  MOTO2: nextAndStandings('moto2'),
  MOTO3: nextAndStandings('moto3'),
  NASCAR: nextAndStandings('nascar'),
  'O’REILLY': nextAndStandings('oreilly'),
  TRUCK: nextAndStandings('truck'),
};

// Resolve each group's codes to the localized series entries.
export function seriesGroups(t) {
  return SERIES_GROUPS.map((group) => ({
    ...group,
    series: group.codes.map((code) => t.series.find((s) => s.code === code)).filter(Boolean),
  }));
}

function CommandChips({ commands, className }) {
  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {commands.map((command) => (
        <code key={command} className="rounded-lg border border-brand/20 bg-brand/10 px-2.5 py-1 font-mono text-xs text-red-200">{command}</code>
      ))}
    </div>
  );
}

// Compact home card: code and name on one line, then the bot commands.
export function CompactSeriesTile({ series }) {
  const commands = SERIES_COMMANDS[series.code];
  return (
    <li className="surface-card surface-card-hover flex min-w-0 flex-col p-4">
      <p className="flex min-w-0 items-baseline gap-3">
        <span className="shrink-0 font-display text-xl font-extrabold leading-none tracking-tight text-red-400">{series.code}</span>
        <span className="truncate text-sm font-semibold text-zinc-200">{series.name}</span>
      </p>
      {commands && <CommandChips commands={commands} className="mt-3" />}
    </li>
  );
}

// Full series card for the /series page: large code, name, optional longer note, then the bot commands.
export function SeriesTile({ series, note, as: Tag = 'li' }) {
  const commands = SERIES_COMMANDS[series.code];
  return (
    <Tag className="surface-card surface-card-hover flex min-w-0 flex-col p-6">
      <span className="font-display text-3xl font-extrabold leading-none tracking-tight text-red-400">{series.code}</span>
      <p className="mt-5 text-lg font-bold leading-snug text-zinc-100">{series.name}</p>
      {note && <p className="mt-3 text-sm leading-relaxed text-zinc-400">{note}</p>}
      {commands && <CommandChips commands={commands} className="mt-auto pt-5" />}
    </Tag>
  );
}
