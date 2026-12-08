import Link from 'next/link';
import Navbar from './Navbar';
import Footer from './Footer';
import { translations } from './i18n';
import { localizedPath } from './site';

export default function CommandsPage({ lang = 'en' }) {
  const t = translations[lang];

  return (
    <div className="min-h-screen">
      <Navbar lang={lang} path="/commands" />
      <main>
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="surface-card relative mb-10 overflow-hidden px-6 py-10 text-center sm:px-12 sm:py-14">
            <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(225,6,0,0.13),transparent_65%)]" />
            <div className="relative mx-auto max-w-3xl">
              <h1 className="section-heading text-4xl sm:text-5xl">{t.commandPage.title}</h1>
              <p className="mx-auto mt-4 max-w-xl leading-relaxed text-zinc-400">{t.commandPage.text}</p>
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {t.fullCommands.map((c) => (
              <div key={c.cmd} className="surface-card flex min-h-36 flex-col px-5 py-4">
                <code className="w-fit max-w-full break-words rounded-lg border border-brand/20 bg-brand/10 px-2.5 py-1.5 font-mono text-sm text-red-200">{c.cmd}</code>
                <p className="mt-2 text-sm leading-relaxed text-zinc-200">{c.desc}</p>
                <p className="mt-auto pt-3 text-xs leading-relaxed text-zinc-400">{c.args}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-center text-sm text-zinc-400">
            <Link href={localizedPath('/#commands', lang)} className="inline-flex min-h-11 items-center text-red-400 hover:text-red-300">
              <span aria-hidden className="mr-1">←</span>{t.nav.commands}
            </Link>
          </p>
        </section>
      </main>
      <Footer lang={lang} />
    </div>
  );
}
