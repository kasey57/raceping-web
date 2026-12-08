import Navbar from './Navbar';
import Footer from './Footer';
import FinalCTA from './FinalCTA';
import { translations } from './i18n';
import { INVITE_URL } from './site';
import { SeriesTile, seriesGroups } from './series-tiles';

function SectionTitle({ title, text }) {
  return (
    <div className="mx-auto mb-12 max-w-2xl text-center">
      <h2 className="section-heading">{title}</h2>
      {text && <p className="mt-4 leading-relaxed text-zinc-400">{text}</p>}
    </div>
  );
}

export default function SeriesContent({ lang = 'en' }) {
  const t = translations[lang];
  const page = t.seriesPage;
  const groups = seriesGroups(t);

  return (
    <div className="min-h-screen">
      <Navbar lang={lang} path="/series" />
      <main>
        <section id="top" className="relative overflow-hidden pb-16 text-center lg:text-left">
          <div aria-hidden className="h-1 w-full bg-gradient-to-r from-brand via-red-400/70 to-transparent" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pt-14 sm:px-6 sm:pt-20 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
            <div>
              <h1 className="hero-in mx-auto max-w-3xl font-display text-4xl font-extrabold leading-[1.06] tracking-tight sm:text-6xl lg:mx-0 lg:text-7xl">
                {page.hero.title1}<span className="text-brand">{page.hero.title2}</span>
              </h1>
              <p className="hero-in mx-auto mt-5 max-w-xl text-lg leading-relaxed text-zinc-400 lg:mx-0" style={{ '--d': '90ms' }}>{page.hero.subtitle}</p>
              <div className="hero-in mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start" style={{ '--d': '180ms' }}>
                <a href={INVITE_URL} className="btn-primary">{page.hero.ctaPrimary}</a>
                <a href="#series-list" className="btn-secondary">{page.hero.ctaSecondary}</a>
              </div>
            </div>

            <div className="surface-card mx-auto w-full max-w-2xl overflow-hidden text-left shadow-2xl shadow-black/50 lg:mx-0">
              <div className="flex items-end justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-6">
                <h2 className="font-display text-xl font-bold text-white sm:text-2xl">{page.hero.panelTitle}</h2>
                <p className="shrink-0 text-right">
                  <span className="block font-display text-3xl font-extrabold leading-none text-red-400">{t.series.length}</span>
                  <span className="text-xs text-zinc-400">{page.hero.stat}</span>
                </p>
              </div>
              <ul className="divide-y divide-white/[0.06]">
                {page.hero.categories.map((category, index) => (
                  <li key={category.name}>
                    <a
                      href={`#series-${groups[index]?.key ?? 'list'}`}
                      className="group flex items-center justify-between gap-4 px-5 py-3.5 transition-colors duration-200 hover:bg-white/[0.03] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-red-400 sm:px-6"
                    >
                      <span className="min-w-0">
                        <span className="block font-semibold text-zinc-100 group-hover:text-white">{category.name}</span>
                        <span className="mt-0.5 block truncate text-sm text-zinc-400">{category.items}</span>
                      </span>
                      <span className="shrink-0 rounded-full bg-red-500/15 px-2.5 py-0.5 text-xs font-semibold tabular-nums text-red-300">{category.count}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="series-list" className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <SectionTitle title={page.list.title} text={page.list.text} />
          <div className="space-y-16">
            {groups.map((group) => (
              <section key={group.key} id={`series-${group.key}`} aria-labelledby={`series-${group.key}-title`}>
                <div className="mb-6 flex items-center gap-2.5 border-b border-white/10 pb-3">
                  <h3 id={`series-${group.key}-title`} className="font-display text-xl font-bold text-white">{page.groupNames[group.key]}</h3>
                  <span className="rounded-full bg-red-500/15 px-2 py-0.5 text-xs font-semibold tabular-nums text-red-300">{group.series.length}</span>
                </div>
                <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {group.series.map((series) => (
                    <SeriesTile key={series.code} series={series} note={series.note} />
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </section>

        <FinalCTA lang={lang} />
      </main>
      <Footer lang={lang} />
    </div>
  );
}
