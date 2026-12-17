import React from 'react';
import { buyerQuestions, type BuyerPage } from '../data/buyerQuestions';


export function BuyerQuestions({ slug }: { slug: BuyerPage }) {
  return <section className="ats-buy">
    <h2>{slug === 'krishi-udhar' ? 'दुकान के रोज़ के सवाल' : 'Before you decide'}</h2>
    <div className="ats-buy-grid">{buyerQuestions[slug].map(([q, a, path, label]) =>
      <article key={q} lang={/[अ-ह]/.test(q) ? "hi" : "en"}><h3>{q}</h3><p>{a}</p><a href={path}>{label} ↗</a></article>
    )}</div>
  </section>;
}
