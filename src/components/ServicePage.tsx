import { ServiceFlow } from './ServiceFlow';
import { BuyingGuide } from './BuyingGuide';
import { draftUrl, atsPhone } from '../lib/enquiry';
import { BuyerQuestions } from './BuyerQuestions';
import { IndustryDemo } from './IndustryDemo';
import { industryFor } from '../data/industries';
import { reading } from '../data/reading';
import { topicFor } from '../resources/topics';
import React, { useEffect } from 'react';
import { services, findService } from '../data/services';
import { PROJECTS } from '../data/projects';
import { applyPageSeo, restoreHomeSeo } from '../lib/seo';

export function serviceSeo(slug: string) {
  const service = findService(slug)!;
  const url = 'https://anythingssolution.com/' + slug;
  const title = service.name + ' in Raipur | Any Things Solution';
  return {
    title, url, description: service.description,
    jsonLd: {
      '@context': 'https://schema.org', '@type': 'Service',
      name: service.name, url, description: service.description,
      provider: { '@id': 'https://anythingssolution.com/#organization' },
      areaServed: 'Raipur, Chhattisgarh, India',
    },
  };
}

export function ServicePage({ slug }: { slug: string }) {
  const service = findService(slug)!;
  const brief = industryFor(slug);
  const topic = brief?.topic ?? topicFor(slug);
  const examples: readonly string[] = service.projects;
  useEffect(() => {
    applyPageSeo(serviceSeo(slug));
    return restoreHomeSeo;
  }, [slug]);

  return (
    <main className="min-h-screen bg-[#101212] text-white">
      <div className="mx-auto max-w-6xl px-6 py-8 md:px-12">
        <nav className="flex items-center justify-between border-b border-white/20 pb-6 text-sm">
          <a href="/">← Any Things Solution</a>
          <a href="/#services" className="text-brand">All services</a>
        </nav>
        <header className="py-16 md:py-24">
          <p className="font-mono-custom text-xs uppercase tracking-[0.2em] text-brand">Raipur · Chhattisgarh</p>
          <h1 className="my-6 text-4xl font-bold leading-tight tracking-tight md:text-6xl">{service.name} in Raipur</h1>
          <p className="max-w-3xl text-lg leading-relaxed text-white/80">{service.intro}</p>
          <nav aria-label="Project enquiry" className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-semibold">
            <a className="rounded-full bg-white px-5 py-3 text-black" data-placement="service"
              href={draftUrl('whatsapp', 'Hello ATS, I am interested in ' + service.name + '. What details do you need for an estimate?')}>Ask for an estimate on WhatsApp ↗</a>
            <a className="py-3 underline underline-offset-4" data-placement="service" href={'tel:+' + atsPhone}>Call ATS</a>
          </nav>
          {brief && <ol aria-label="Example workflow" className="mt-10 grid gap-1 sm:grid-cols-3">
            {brief.flow.map((step, i) => <li key={step} className="flex items-center gap-4 bg-white/10 p-5">
              <span className="font-mono text-brand">0{i + 1}</span>{step}
            </li>)}
          </ol>}
          {!brief && <ServiceFlow slug={slug} />}
          <IndustryDemo slug={slug} />
        </header>
        <BuyingGuide slug={slug} />
        {service.steps.map(([name, detail], index) => (
          <section key={name} className="grid gap-4 border-t border-white/20 py-8 md:grid-cols-[1fr_2fr]">
            <h2 className="text-xl font-semibold"><span className="mr-3 text-brand">0{index + 1}</span>{name}</h2>
            <p className="leading-7 text-white/75">{detail}</p>
          </section>
        ))}
        <BuyerQuestions slug={slug as keyof typeof services} />
        <section className="my-8 bg-white p-6 text-black md:p-10">
          <h2 className="text-2xl font-bold">{service.question}</h2>
          <p className="my-5 max-w-3xl leading-7">{service.answer}</p>
          <a className="inline-block bg-black px-5 py-3 text-white" href={'mailto:anythingssolution@gmail.com?subject=' + encodeURIComponent(service.name)}>Discuss your project ↗</a>
        </section>
        {examples.length > 0 && <section className="py-8">
          <h2 className="text-2xl font-bold">Selected ATS projects</h2>
          {PROJECTS.filter(p => examples.includes(p.slug)).map(p => (
            <a key={p.slug} href={'/work/' + p.slug} className="mt-5 block border-t border-white/20 pt-5 hover:text-brand">{p.title} · {p.subtitle} ↗</a>
          ))}
        </section>}
        <nav className="flex flex-wrap gap-6 border-t border-white/20 pt-6" aria-label="Software options">
          {brief && <a className="text-brand" href={brief.destination}>{brief.action} ↗</a>}
          {topic && reading[topic].filter(([path]) => path !== '/' + slug).map(([path, label]) => <a key={path} href={path}>{label} ↗</a>)}
          <a href={'/guides#' + topic}>Related guides ↗</a>
          <a href="/tools">Free tools ↗</a>
          <a href="/products">Explore ready-to-use products ↗</a>
          <a href="/products#custom">Custom development by industry ↗</a>
        </nav>
        <nav aria-label="Related services" className="flex flex-wrap gap-5 py-8 text-sm text-brand">
          {Object.entries(services).filter(([key]) => key !== slug).map(([key, item]) =>
            <a key={key} href={'/' + key}>{item.name}</a>)}
        </nav>
      </div>
    </main>
  );
}
