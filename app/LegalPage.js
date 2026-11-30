'use client';

import Navbar from './Navbar';
import Footer from './Footer';
import { useLang } from './LanguageProvider';
import { LegalDoc } from './LegalDoc';

// Legal document page that follows the site language (EN/PL texts).
export default function LegalPage({ en, pl }) {
  const { lang } = useLang();
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <div aria-hidden className="h-1 w-full bg-gradient-to-r from-brand via-red-400/70 to-transparent" />
        <div className="mx-auto max-w-6xl px-4 pb-20 pt-14 sm:px-6 sm:pt-20">
          <LegalDoc text={lang === 'pl' ? pl : en} tocLabel={lang === 'pl' ? 'Na tej stronie' : 'On this page'} />
        </div>
      </main>
      <Footer />
    </div>
  );
}
