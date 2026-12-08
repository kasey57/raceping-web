import Navbar from './Navbar';
import Footer from './Footer';
import { LegalDoc } from './LegalDoc';

// Legal document page in one language. `path` is the English path, used by the language toggle.
export default function LegalPage({ lang = 'en', path, text }) {
  return (
    <div className="min-h-screen">
      <Navbar lang={lang} path={path} />
      <main>
        <div aria-hidden className="h-1 w-full bg-gradient-to-r from-brand via-red-400/70 to-transparent" />
        <div className="mx-auto max-w-6xl px-4 pb-20 pt-14 sm:px-6 sm:pt-20">
          <LegalDoc text={text} tocLabel={lang === 'pl' ? 'Na tej stronie' : 'On this page'} />
        </div>
      </main>
      <Footer lang={lang} />
    </div>
  );
}
