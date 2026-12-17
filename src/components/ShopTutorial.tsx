import { shopSite } from '../data/catalog';
import React from 'react';
import { CirclePlay } from 'lucide-react';

const lessons = [
  ['dukaan-kaise-jode', 'अपनी दुकान कैसे जोड़ें', '1:34', ['copy-se-digital-khata']],
  ['grahak-kaise-jode', 'ग्राहक जोड़ें और लिस्ट देखें', '1:36', ['khad-beej-udhar-khata']],
  ['dealer-se-maal-kharide', 'डीलर से माल खरीदें', '1:30', ['dealer-purchase-register']],
  ['stock-expiry-kaise-dekhe', 'स्टॉक और एक्सपायरी देखें', '2:42', ['krishi-dukan-stock', 'pesticide-batch-expiry']],
  ['bill-kaise-banaye', 'नया बिल, प्रिंट और WhatsApp', '2:53', ['khad-beej-billing']],
  ['udhar-ka-paisa-jama-kare', 'उधार का पैसा मिला तो लिखें', '0:58', ['dukan-daily-hisab']],
  ['vasooli-paise-ka-wada', 'वसूली और पैसे का वादा', '1:32', ['fasal-udhar-list', 'udhar-vasuli-message']],
] as const;

export function ShopTutorial({ guide }: { guide?: string }) {
  const matches = lessons.filter(([, , , guides]) => !guide || guides.some(g => g === guide));
  if (!matches.length) return null;
  return <nav lang="hi" aria-label="कृषि उधार के वीडियो" className="ats-videos">
    {matches.map(([id, title, duration]) =>
      <a key={id} href={shopSite + '/videos/' + id + '/'}>
        <CirclePlay aria-hidden size={30} />
        <span>हिंदी वीडियो · {duration}<strong>{title} ↗</strong></span>
      </a>)}
  </nav>;
}
