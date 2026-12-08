'use client';

import { useState } from 'react';

// Filter predicates, in the same order as the `filters` labels passed in.
const PREDICATES = [
  () => true,
  (cmd) => /next|calendar|schedule|today|raceweek/.test(cmd),
  (cmd) => /result|last|standings/.test(cmd),
  (cmd) => /remind|timezone|setup|lang/.test(cmd),
];

export default function CommandsFilter({ label, filters, commands }) {
  const [filter, setFilter] = useState(0);
  const visible = commands.filter(([cmd]) => PREDICATES[filter](cmd));

  return (
    <>
      <div className="mb-6 flex flex-wrap justify-center gap-2" role="group" aria-label={label}>
        {filters.map((name, index) => (
          <button key={name} type="button" onClick={() => setFilter(index)} aria-pressed={filter === index} className={`min-h-11 rounded-full border px-4 py-2 text-sm font-medium transition ${filter === index ? 'border-brand/40 bg-brand/15 text-red-200' : 'border-white/10 bg-white/[0.03] text-zinc-400 hover:border-white/20 hover:text-white'}`}>
            {name}
          </button>
        ))}
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {visible.map(([cmd, desc]) => (
          <div key={cmd} className="surface-card flex items-center justify-between gap-4 px-4 py-4 sm:px-5">
            <code className="shrink-0 rounded-lg border border-brand/20 bg-brand/10 px-2.5 py-1.5 font-mono text-sm text-red-200">{cmd}</code>
            <span className="text-right text-sm leading-relaxed text-zinc-400">{desc}</span>
          </div>
        ))}
      </div>
    </>
  );
}
