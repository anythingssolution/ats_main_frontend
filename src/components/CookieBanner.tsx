import React, { useEffect, useState } from 'react';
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
  if (!visible) return null;
  const hindi = document.documentElement.lang === 'hi' || /^\/krishi-udhar\/?$/.test(location.pathname);
  const choose = (choice: 'allow' | 'decline') => {
    saveAnalyticsChoice(choice);
    setVisible(false);
  };
  return (
    <aside lang={hindi ? 'hi' : 'en'} aria-label={hindi ? 'कुकी विकल्प' : 'Analytics cookies'}
      className="fixed bottom-3 left-3 z-[80] w-[min(22rem,calc(100%-1.5rem))] rounded-2xl border border-black/10 bg-white p-4 text-sm text-neutral-900 shadow-xl print:hidden">
      <p>{hindi ? 'क्या हम पेज और बटन का उपयोग समझने के लिए Google Analytics कुकीज़ इस्तेमाल कर सकते हैं?' :
        'Allow Google Analytics cookies to measure page visits and button clicks?'}</p>
      <div className="mt-3 flex items-center gap-2">
        <a href="/privacy-policy#analytics" className="mr-auto underline">{hindi ? 'जानकारी' : 'Privacy'}</a>
        <button className="cursor-pointer rounded-full border px-4 py-2" onClick={() => choose('decline')}>{hindi ? 'नहीं' : 'Decline'}</button>
        <button className="cursor-pointer rounded-full bg-black px-4 py-2 text-white" onClick={() => choose('allow')}>{hindi ? 'अनुमति दें' : 'Allow'}</button>
      </div>
    </aside>
  );
}
