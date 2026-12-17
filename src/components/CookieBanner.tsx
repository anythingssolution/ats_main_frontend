import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { analyticsChoice, saveAnalyticsChoice } from '../lib/analytics';

export function CookieBanner() {
  const [visible, setVisible] = useState(() => analyticsChoice() === null);
  useEffect(() => {
    const show = () => setVisible(true);
    const refresh = () => setVisible(analyticsChoice() === null);
    window.addEventListener('ats:cookie-settings', show);
    window.addEventListener('storage', refresh);
    return () => {
      window.removeEventListener('ats:cookie-settings', show);
      window.removeEventListener('storage', refresh);
    };
  }, []);
  const banner = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const el = banner.current;
    if (!visible || !el) return;
    const sync = () => document.documentElement.style.setProperty('--consent-height', el.offsetHeight + 'px');
    const observer = new ResizeObserver(sync);
    observer.observe(el);
    sync();
    return () => {
      observer.disconnect();
      document.documentElement.style.removeProperty('--consent-height');
    };
  }, [visible]);
  if (!visible) return null;
  const hindi = document.documentElement.lang === 'hi' || /^\/krishi-udhar\/?$/.test(location.pathname);
  const choose = (choice: 'allow' | 'decline') => {
    saveAnalyticsChoice(choice);
    setVisible(false);
  };
  return (
    <aside ref={banner} lang={hindi ? 'hi' : 'en'} aria-label={hindi ? 'कुकी विकल्प' : 'Analytics cookies'}
      className="ats-consent print:hidden">
      <p>{hindi ? 'क्या हम पेज और बटन का उपयोग समझने के लिए Google Analytics कुकीज़ इस्तेमाल कर सकते हैं?' :
        'Allow Google Analytics cookies to measure page visits and button clicks?'}</p>
      <div className="flex items-center gap-3">
        <a href="/privacy-policy#analytics" className="mr-auto underline underline-offset-2">{hindi ? 'जानकारी' : 'Privacy'}</a>
        <button className="cursor-pointer rounded-full border px-4 py-2" onClick={() => choose('decline')}>{hindi ? 'नहीं' : 'Decline'}</button>
        <button className="cursor-pointer rounded-full bg-black px-4 py-2 text-white" onClick={() => choose('allow')}>{hindi ? 'अनुमति दें' : 'Allow'}</button>
      </div>
    </aside>
  );
}
