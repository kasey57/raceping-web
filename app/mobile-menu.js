'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

// Menu button and dropdown for narrow screens. The panel hangs below the sticky header.
export default function MobileMenu({ links, labels, langToggle }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <button
        type="button"
        className="min-h-11 rounded-lg border border-white/15 bg-white/[0.03] px-3 py-2 text-sm text-zinc-200 lg:hidden"
        aria-expanded={open}
        aria-controls="mobile-navigation"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? labels.close : labels.menu}
      </button>
      {open && (
        <nav id="mobile-navigation" className="absolute inset-x-0 top-full border-y border-white/10 bg-carbon/95 px-4 py-3 backdrop-blur-xl lg:hidden" aria-label={labels.nav}>
          <div className="mx-auto flex max-w-7xl flex-col gap-1 text-sm text-zinc-300">
            {links.map((link) => (
              <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className="rounded-lg px-3 py-2.5 transition hover:bg-white/[0.06] hover:text-white">{link.label}</Link>
            ))}
            {langToggle && <div className="mt-2 border-t border-white/10 px-3 pt-3 md:hidden">{langToggle}</div>}
          </div>
        </nav>
      )}
    </>
  );
}
