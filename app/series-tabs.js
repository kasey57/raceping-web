'use client';

import { useEffect, useRef, useState } from 'react';

// Underline tabs with a count per series group. Panels are rendered on the server and passed in;
// inactive ones are hidden, so the static HTML still lists all series. Arrow keys, Home and End move between tabs.
export default function SeriesTabs({ label, tabs }) {
  const [active, setActive] = useState(0);
  const [moreRight, setMoreRight] = useState(false);
  const scrollerRef = useRef(null);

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
    const next = (index + tabs.length) % tabs.length;
    setActive(next);
    document.getElementById(`series-tab-${tabs[next].key}`)?.focus();
  }

  function onKeyDown(event, index) {
    const moves = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: tabs.length - 1 };
    if (!(event.key in moves)) return;
    event.preventDefault();
    focusTab(moves[event.key]);
  }

  return (
    <div>
      <div ref={scrollerRef} className={`series-tabs overflow-x-auto overflow-y-hidden border-b border-white/10 ${moreRight ? 'series-tabs--more' : ''}`}>
        <div role="tablist" aria-label={label} className="flex w-max gap-6 sm:gap-8">
          {tabs.map((tab, index) => {
            const selected = index === active;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                id={`series-tab-${tab.key}`}
                aria-controls={`series-panel-${tab.key}`}
                aria-selected={selected}
                tabIndex={selected ? 0 : -1}
                onClick={(event) => {
                  setActive(index);
                  event.currentTarget.scrollIntoView({ block: 'nearest', inline: 'nearest' });
                }}
                onKeyDown={(event) => onKeyDown(event, index)}
                className={`group -mb-px flex min-h-12 shrink-0 items-center gap-2.5 border-b-2 px-0.5 pb-3 pt-2 font-display text-base font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-400 ${selected ? 'border-red-500 text-white' : 'border-transparent text-zinc-400 hover:border-white/25 hover:text-zinc-100'}`}
              >
                {tab.name}
                <span className={`rounded-full px-2 py-0.5 font-sans text-xs font-semibold tabular-nums ${selected ? 'bg-red-500/15 text-red-300' : 'bg-white/[0.06] text-zinc-300'}`}>
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>
      {tabs.map((tab, index) => (
        <div
          key={tab.key}
          role="tabpanel"
          id={`series-panel-${tab.key}`}
          aria-labelledby={`series-tab-${tab.key}`}
          tabIndex={0}
          hidden={index !== active}
          className="pt-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-400"
        >
          {tab.panel}
        </div>
      ))}
    </div>
  );
}
