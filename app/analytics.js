'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Script from 'next/script';

// Google Analytics loads only after the visitor accepts it; the choice is kept in localStorage.
const GA_MEASUREMENT_ID = 'G-BK83PH0Z8M';
const STORAGE_KEY = 'raceping-analytics-consent';
const OPEN_EVENT = 'raceping:consent-open';

function readChoice() {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function saveChoice(value) {
  try {
    window.localStorage.setItem(STORAGE_KEY, value);
  } catch {
    // Private mode without storage: the choice lasts for this page view only.
  }
}

// Remove the _ga cookies GA4 set, on every domain variant it may have used.
function clearAnalyticsCookies() {
  const host = window.location.hostname;
  const domains = ['', host, `.${host}`, `.${host.replace(/^www\./, '')}`];
  document.cookie.split(';')
    .map((cookie) => cookie.split('=')[0].trim())
    .filter((name) => name === '_ga' || name.startsWith('_ga_'))
    .forEach((name) => {
      domains.forEach((domain) => {
        document.cookie = `${name}=; Max-Age=0; path=/${domain ? `; domain=${domain}` : ''}`;
      });
    });
}

// Footer button that reopens the consent banner.
export function CookieSettingsButton({ label }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}
      className="inline-flex min-h-11 items-center hover:text-white"
    >
      {label}
    </button>
  );
}

export default function Analytics({ labels, privacyHref }) {
  const [choice, setChoice] = useState(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const stored = readChoice();
    setChoice(stored);
    setOpen(stored !== 'granted' && stored !== 'denied');
    const reopen = () => setOpen(true);
    window.addEventListener(OPEN_EVENT, reopen);
    return () => window.removeEventListener(OPEN_EVENT, reopen);
  }, []);

  function decide(value) {
    saveChoice(value);
    setChoice(value);
    setOpen(false);
    const granted = value === 'granted';
    window[`ga-disable-${GA_MEASUREMENT_ID}`] = !granted;
    window.gtag?.('consent', 'update', { analytics_storage: granted ? 'granted' : 'denied' });
    if (!granted) clearAnalyticsCookies();
  }

  return (
    <>
      {choice === 'granted' && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`} strategy="afterInteractive" />
          <Script id="google-analytics" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
function gtag(){window.dataLayer.push(arguments);}
window.gtag = gtag;
gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
gtag('js', new Date());
gtag('config', '${GA_MEASUREMENT_ID}');`}
          </Script>
        </>
      )}
      {open && (
        <section
          aria-label={labels.label}
          className="fixed inset-x-3 bottom-3 z-30 mx-auto max-w-3xl rounded-2xl border border-white/15 bg-panel px-5 py-4 shadow-[0_18px_50px_rgba(0,0,0,0.45)] sm:bottom-5 sm:flex sm:items-center sm:gap-6"
        >
          <p className="text-sm leading-relaxed text-zinc-300">
            {labels.text}{' '}
            <Link href={privacyHref} className="text-red-300 underline decoration-red-300/40 underline-offset-2 hover:text-red-200">{labels.privacy}</Link>
          </p>
          {/* Both choices get the same weight so rejecting is as easy as accepting. */}
          <div className="mt-4 grid shrink-0 grid-cols-2 gap-2 sm:mt-0 sm:flex">
            <button type="button" onClick={() => decide('denied')} className="btn-secondary min-h-11 px-4 py-2 text-sm">{labels.reject}</button>
            <button type="button" onClick={() => decide('granted')} className="btn-secondary min-h-11 px-4 py-2 text-sm">{labels.accept}</button>
          </div>
        </section>
      )}
    </>
  );
}
