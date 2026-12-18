import React, { useState } from 'react';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { clinicTopics } from './clinicTopics';
import { clinicSite } from '../data/catalog';

type Topic = NonNullable<(typeof clinicTopics)[string]>[number];

// Link each guide to a useful next step in another existing guide.
const nextStep: Record<string, [string, string]> = {
  family: ['clinic-patient-portal#cq-book', 'Book a visit for a parent'],
  handover: ['clinic-daily-collection#cq-fees', 'Check the remaining bill'],
  slots: ['clinic-token-management#cq-walk-in', 'See how the queue moves'],
  'solo-doctor': ['clinic-appointment-management#cq-slots', 'Check slots between consultations'],
  'walk-in': ['clinic-reception-staff#cq-reception', 'Review the morning list'],
  due: ['clinic-appointment-management#cq-reschedule', 'Move a follow-up appointment'],
  fees: ['digital-prescription-software#cq-handover', 'Follow a prescription to the desk'],
  reception: ['clinic-patient-record-management#cq-registration', 'Find a returning patient'],
  register: ['clinic-reception-staff#cq-training', 'Train a new receptionist'],
  book: ['clinic-patient-record-management#cq-family', 'Understand family profiles'],
};

function Example({ topic }: { topic: Topic }) {
  const [selected, select] = useState(0);
  return (
    <div className="cq-example">
      <small>Sample only · हर कदम पर टैप करें</small>
      <div role="group" aria-label={topic.title + ' example'}>
        {topic.steps.map(([label, value], i) => (
          <button type="button" key={label} aria-pressed={selected === i} onClick={() => select(i)}>
            <span>0{i + 1}</span>
            {label}
            <strong>{value}</strong>
          </button>
        ))}
      </div>
      <p lang="hi" aria-live="polite">{topic.steps[selected][2]}</p>
    </div>
  );
}

export function ClinicQuestions({ slug }: { slug: string }) {
  const topics = clinicTopics[slug];
  if (!topics) return null;
  const patient = slug === 'clinic-patient-portal';
  const related = nextStep[topics[0].id];
  return (
    <section className="cq" id="questions" aria-labelledby="cq-heading">
      <small>{patient ? 'Patient guide' : 'Clinic guide'} · Hindi + English</small>
      <h2 id="cq-heading">{patient ? 'Before and after your visit' : 'Questions from the clinic'}</h2>
      {topics.length > 1 && <nav aria-label="Jump to a question group">
        {topics.map(t => <a key={t.id} href={'#cq-' + t.id}>{t.title} ↓</a>)}
      </nav>}
      {topics.map(topic => (
        <section key={topic.id} id={'cq-' + topic.id}>
          <h3>{topic.title}</h3>
          <Example topic={topic} />
          {topic.questions.map(([kind, question, english, answer]) => (
            <details key={question}>
              <summary>
                <span><b lang="hi-Latn">{question}</b><span>{english}</span></span>
                <ChevronDown aria-hidden />
              </summary>
              <small>{kind === 'product' ? 'In the clinic software' : 'Practical tip'}</small>
              <p lang="hi-Latn">{answer}</p>
            </details>
          ))}
        </section>
      ))}
      <div className="cq-links">
        {related && <a className="res-jump" href={'/guides/' + related[0]}>{related[1]} →</a>}
        <a className="res-jump" href={patient ? clinicSite + '/login?portal=patient' : clinicSite + '/demo'}>
          {patient ? 'Sign in to check your appointment' : 'Request a demo · ' + topics[0].title}
          <ArrowRight aria-hidden />
        </a>
      </div>
    </section>
  );
}
