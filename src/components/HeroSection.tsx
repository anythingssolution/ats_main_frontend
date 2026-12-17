import React, { useState, useLayoutEffect, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Menu, X, ArrowDown, ArrowRight, ArrowUpRight, Globe, Smartphone, BarChart3, Palette, Presentation, Bot, Facebook, Instagram, Github, Linkedin, Twitter } from 'lucide-react';
import { GridTransitionSection } from './GridTransitionSection';
import { FloatingImagesBackground } from './FloatingImagesBackground';
import { TiltPortfolioSection } from './TiltPortfolioSection';
import { CaseStudiesSection, OfferSections } from './OfferSections';
import { ClientSatisfactionSection } from './ClientSatisfactionSection';
import { ServiceFlow } from './ServiceFlow';
import { ContactModal } from './ContactModal';
import { navigate } from '../lib/navigate';

gsap.registerPlugin(ScrollTrigger);



const sections = [
  { label: 'Services', id: 'services' },
  { label: 'Work', id: 'method' },
  { label: 'About', id: 'about' },
  { label: 'Portfolio', id: 'portfolio' },
  { label: 'Clients', id: 'clients' },
  { label: 'Stories', id: 'stories' },
];

// Pinned panels use the timeline position. Other sections reserve header space in CSS.
function scrollHome(id: string, smooth = false) {
  if (!id) return;
  const target = id === 'work' ? 'method' : id;
  const trigger = ScrollTrigger.getById(target === 'portfolio' ? 'portfolio-trigger' : target);
  const behavior = smooth && !window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'smooth' : 'auto';
  if (trigger) window.scrollTo({ top: trigger.start, behavior });
  else document.getElementById(target)?.scrollIntoView({ behavior, block: 'start' });
}

interface HeroSectionProps {
  onReplayLoader: () => void;
  isLoading: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onReplayLoader, isLoading }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const lettersWrapperRef = useRef<HTMLDivElement>(null);
  const headerLogoTargetRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLElement>(null);
  const servicesRef = useRef<HTMLElement>(null);
  /** true = light nav text (sitting over a dark section) */
  const [navOnDark, setNavOnDark] = useState(false);
  const [initialEmail, setInitialEmail] = useState('');
  const [contactOpen, setContactOpen] = useState(false);

  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const dismiss = (event: Event) => {
      if (!headerRef.current?.contains(event.target as Node)) setMenuOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('focusin', dismiss);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('focusin', dismiss);
      document.removeEventListener('keydown', escape);
    };
  }, [menuOpen]);

  const scrollToSection = (id: string) => {
    setMenuOpen(false);
    window.history.pushState(null, '', '#' + id);
    scrollHome(id, true);
  };

  useEffect(() => {
    if (isLoading) return;

    const performScroll = (smooth = false) => scrollHome(window.location.hash.slice(1), smooth);
    performScroll(false);
    const t1 = window.setTimeout(() => performScroll(false), 80);
    const t2 = window.setTimeout(() => performScroll(false), 240);
    const t3 = window.setTimeout(() => performScroll(false), 600);

    const onPop = () => performScroll(true);
    const onHashChange = () => performScroll(true);
    window.addEventListener('popstate', onPop);
    window.addEventListener('hashchange', onHashChange);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.removeEventListener('popstate', onPop);
      window.removeEventListener('hashchange', onHashChange);
    };
  }, [isLoading]);

  // Fixed nav — flip link/CTA colors from the section under the bar
  useEffect(() => {
    if (isLoading) return;

    const triggers: ScrollTrigger[] = [];

    const grid = document.querySelector<HTMLElement>('[data-grid-transition]');
    if (grid) {
      triggers.push(
        ScrollTrigger.create({
          trigger: grid,
          start: 'top top+=80',
          end: 'bottom top+=80',
          onUpdate: (self) => {
            // Grid stays black until late, then fills light
            setNavOnDark(self.progress < 0.72);
          },
          onLeave: () => setNavOnDark(false),
          onLeaveBack: () => setNavOnDark(false),
        })
      );
    }

    triggers.push(
      ScrollTrigger.create({
        trigger: '#services',
        start: 'top top+=80',
        end: 'bottom top+=80',
        onEnter: () => setNavOnDark(true),
        onEnterBack: () => setNavOnDark(true),
        onLeave: () => setNavOnDark(false),
        onLeaveBack: () => setNavOnDark(false),
      })
    );

    triggers.push(
      ScrollTrigger.create({
        trigger: '#offer',
        start: 'top top+=80',
        end: 'bottom top+=80',
        onEnter: () => setNavOnDark(true),
        onEnterBack: () => setNavOnDark(true),
        onLeave: () => setNavOnDark(false),
        onLeaveBack: () => setNavOnDark(false),
      })
    );

    triggers.push(
      ScrollTrigger.create({
        trigger: '#method',
        start: 'top top+=80',
        end: 'bottom top+=80',
        onEnter: () => setNavOnDark(true),
        onEnterBack: () => setNavOnDark(true),
        onLeave: () => setNavOnDark(false),
        onLeaveBack: () => setNavOnDark(false),
      })
    );

    const portfolio = document.querySelector<HTMLElement>('[data-portfolio-tilt]');
    if (portfolio) {
      triggers.push(
        ScrollTrigger.create({
          trigger: portfolio,
          start: 'top top+=80',
          end: 'bottom top+=80',
          onEnter: () => setNavOnDark(true),
          onEnterBack: () => setNavOnDark(true),
          onLeave: () => setNavOnDark(false),
          onLeaveBack: () => setNavOnDark(false),
        })
      );
    }

    const marquee = document.querySelector<HTMLElement>('[data-about-marquee]');
    if (marquee) {
      triggers.push(
        ScrollTrigger.create({
          trigger: marquee,
          start: 'top top+=80',
          end: 'bottom top+=80',
          onEnter: () => setNavOnDark(true),
          onEnterBack: () => setNavOnDark(true),
          onLeave: () => setNavOnDark(false),
          onLeaveBack: () => setNavOnDark(false),
        })
      );
    }

    return () => triggers.forEach((t) => t.kill());
  }, [isLoading]);

  // Intro — letters slide in once and stay. Do not revert them when the
  // preloader finishes or they snap/shrink as GSAP restores opacity-0.
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      if (window.location.hash) {
        gsap.set('.hero-letter', { opacity: 1, x: 0 });
      } else {
        gsap.fromTo('.hero-letter', { x: '-100vw', opacity: 0 }, {
          x: 0, opacity: 1, duration: 1.4, ease: 'power4.out', stagger: 0.12,
        });
      }
      gsap.set('.secondary-ui', { opacity: 0, y: 20 });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  useLayoutEffect(() => {
    if (isLoading) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.secondary-ui',
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 1.3,
          ease: 'power2.out',
          stagger: 0.08,
          delay: 0.1,
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [isLoading]);

  // ScrollTrigger — shrink letters wrapper from hero center → nav center
  useLayoutEffect(() => {
    if (isLoading) return;

    let cancelled = false;
    let ctx: gsap.Context | null = null;

    const setupDock = () => {
      if (cancelled) return;
      const targetHash = window.location.hash.replace('#', '');

      const hero = heroRef.current;
      const header = headerRef.current;
      const lettersWrapper = lettersWrapperRef.current;
      const logoTarget = headerLogoTargetRef.current;

      if (!hero || !header || !lettersWrapper || !logoTarget) return;

      ctx = gsap.context(() => {
        const lettersRow = lettersWrapper.querySelector('div');
        if (!lettersRow) return;

        const letters = Array.from(lettersRow.querySelectorAll<HTMLElement>('.hero-letter'));

        // Keep the loader layout on the CSS classes. justify-content / width / gap
        // are not numeric, so the scroll tween snaps them as soon as it is created
        // and Any + Solution slide toward Things while the page is still at the top.
        lettersRow.style.removeProperty('width');
        lettersRow.style.removeProperty('gap');
        lettersRow.style.removeProperty('justify-content');
        lettersRow.style.removeProperty('padding-left');
        lettersRow.style.removeProperty('padding-right');

        const dock = { dx: letters.map(() => 0), x: 0, y: 0, scale: 1 };
        let measuring = false;

        const measure = () => {
          if (measuring) return;
          measuring = true;
          gsap.set(letters, { x: 0 });
          gsap.set(lettersRow, { x: 0, y: 0, scale: 1, transformOrigin: '50% 50%' });

          const rowRect = lettersRow.getBoundingClientRect();
          const targetRect = logoTarget.getBoundingClientRect();
          const isMobile = window.innerWidth < 768;
          const targetHeight = isMobile ? 18 : 26;
          const scale = rowRect.height > 0 ? targetHeight / rowRect.height : 1;
          const layoutGap = (isMobile ? 2 : 3) / Math.max(scale, 0.01);

          const capRects = letters.map((letter) => {
            const cap = letter.querySelector('.hero-capital');
            return (cap ?? letter).getBoundingClientRect();
          });
          const total =
            capRects.reduce((sum, rect) => sum + rect.width, 0) +
            layoutGap * Math.max(0, capRects.length - 1);
          let cursor = rowRect.left + (rowRect.width - total) / 2;
          dock.dx = capRects.map((rect) => {
            const delta = cursor - rect.left;
            cursor += rect.width + layoutGap;
            return delta;
          });

          dock.x = targetRect.left + targetRect.width / 2 - (rowRect.left + rowRect.width / 2);
          dock.y = targetRect.top + targetRect.height / 2 - (rowRect.top + rowRect.height / 2);
          dock.scale = scale;
          measuring = false;
        };

        measure();

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: hero,
            start: 'top top',
            // Extra scroll room so the next section can rise in while ATS docks in the nav
            end: '+=120%',
            scrub: true,
            pin: true,
            // Let the next section scroll UP over the hero (no empty white gap)
            pinSpacing: false,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onRefreshInit: () => measure(),
          },
        });

        // Pack the capitals on scroll only. x stays 0 at the top, so the words
        // remain where the loader placed them until the user actually scrolls.
        letters.forEach((letter, index) => {
          tl.fromTo(
            letter,
            { x: 0 },
            {
              x: () => dock.dx[index] ?? 0,
              ease: 'none',
              immediateRender: false,
            },
            0
          );
        });

        tl.fromTo(
          lettersRow,
          { x: 0, y: 0, scale: 1 },
          {
            x: () => dock.x,
            y: () => dock.y,
            scale: () => dock.scale,
            transformOrigin: '50% 50%',
            ease: 'none',
            immediateRender: false,
          },
          0
        )
          .to(
            '.hero-capital',
            {
              fontWeight: 700,
              ease: 'none',
            },
            0
          )
          .to(
            '.hero-lowercase',
            {
              opacity: 0,
              duration: 0.25,
              ease: 'power1.out',
            },
            0
          )
          .to(
            '.hero-lowercase',
            {
              scaleX: 0,
              duration: 0.55,
              ease: 'power2.inOut',
            },
            0.12
          )
          .to(lettersWrapper, { '--hero-wash': 0, ease: 'none' }, 0)
          .to(
            '.header-center-text',
            {
              opacity: 0,
              ease: 'none',
            },
            0
          )
          // Fade hero quote / CTA at the same pace as the "ny/hings/olution" collapse
          // so it reads as one synced motion instead of vanishing early.
          .to(
            '.hero-secondary-ui, h1.hero-halo',
            {
              autoAlpha: 0,
              y: -24,
              duration: 0.65,
              ease: 'power2.inOut',
            },
            0
          );
      }, containerRef);

      if (targetHash) {
        requestAnimationFrame(() => {
          ScrollTrigger.refresh();
          if (window.location.hash.slice(1) === targetHash) scrollHome(targetHash);
        });
      }
    };

    const start = () => {
      const run = () => requestAnimationFrame(setupDock);
      if (document.fonts?.ready) {
        void document.fonts.ready.then(run);
      } else {
        run();
      }
    };

    const hasHash = Boolean(window.location.hash);
    const timer = window.setTimeout(start, hasHash ? 40 : 650);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      ctx?.revert();
    };
  }, [isLoading]);

  useLayoutEffect(() => {
    if (isLoading) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        gsap.from(el, {
          y: 36,
          opacity: 0,
          duration: 0.95,
          ease: 'power3.out',
          immediateRender: false,
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            toggleActions: 'play none none reverse',
          },
        });
      });

      gsap.utils.toArray<HTMLElement>('[data-service-card]').forEach((el, i) => {
        gsap.from(el, {
          y: 56,
          opacity: 0,
          duration: 0.85,
          delay: (i % 3) * 0.1,
          ease: 'power3.out',
          immediateRender: false,
          scrollTrigger: {
            trigger: el,
            start: 'top 92%',
            toggleActions: 'play none none reverse',
          },
        });
      });

      gsap.utils.toArray<HTMLElement>('[data-rule-line]').forEach((el) => {
        gsap.from(el, {
          scaleX: 0,
          transformOrigin: 'center center',
          duration: 1.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            toggleActions: 'play none none reverse',
          },
        });
      });
    }, containerRef);

    const refresh = () => ScrollTrigger.refresh();
    const raf = requestAnimationFrame(refresh);

    return () => {
      cancelAnimationFrame(raf);
      ctx.revert();
    };
  }, [isLoading]);

  return (
    <div ref={containerRef} className="relative w-full bg-white text-[#111111] select-none font-sans">

      {/* FIXED HEADER — keep text separate from moving sections */}
      <header
        ref={headerRef}
        data-tone={navOnDark ? 'dark' : 'light'}
        className="hero-nav fixed top-0 left-0 right-0 z-50 px-4 py-3 md:px-8 md:py-3.5"
      >
        <div className="relative z-10 flex items-center justify-between gap-4">
          {/* Left: Logo + nav links */}
          <div className="secondary-ui z-10 flex min-w-0 items-center gap-4 xl:gap-7">
            <button
              type="button"
              onClick={() => { setMenuOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="shrink-0 cursor-pointer"
              aria-label="Any Things Solution home"
            >
              <img
                src={navOnDark ? '/nav-logo-light.png' : '/nav-logo.png'}
                alt="ATS Any Things Solution"
                className="h-9 w-auto md:h-11"
              />
            </button>
            <nav className="hidden min-w-0 items-center gap-2.5 lg:flex xl:gap-5 min-[1440px]:gap-7">
              {sections.map((item) => (
                <button
                  key={item.label}
                  onClick={() => scrollToSection(item.id)}
                  className={`shrink-0 font-mono-custom text-[11px] uppercase tracking-[0.07em] font-medium transition-colors duration-300 cursor-pointer xl:tracking-[0.16em] min-[1440px]:text-xs min-[1440px]:tracking-[0.2em] ${
                    navOnDark
                      ? 'text-white/70 hover:text-white'
                      : 'text-neutral-600 hover:text-black'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Center: tagline + dock target for the ATS letters */}
          <div className="ats-dock pointer-events-none absolute left-1/2 top-1/2 flex h-10 w-[7.5rem] -translate-x-1/2 -translate-y-1/2 items-center justify-center xl:w-[16rem]">
            <div
              className={`header-center-text hidden text-center font-mono-custom text-[10px] font-bold uppercase leading-tight tracking-[0.18em] transition-colors duration-300 2xl:block ${
                navOnDark ? 'text-white' : 'text-neutral-900'
              }`}
            >
              Your problems · Solved with tech
            </div>
            <div
              ref={headerLogoTargetRef}
              className="absolute inset-0 flex items-center justify-center pointer-events-none"
              aria-hidden="true"
            />
          </div>

          {/* Products stays available on mobile alongside the existing hero contact action */}
          <div className="secondary-ui z-10 ml-auto flex shrink-0 items-center gap-2 sm:gap-5">
            <a href="/products" className={`font-mono-custom text-[11px] font-medium uppercase tracking-[0.16em] hover:underline ${navOnDark ? 'text-white' : 'text-black'}`}>Products</a>
            <button
              onClick={() => setContactOpen(true)}
              className={`hidden md:flex items-center gap-2 text-xs font-mono-custom uppercase font-bold tracking-widest px-5 py-2.5 rounded-full transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer ${
                navOnDark
                  ? 'bg-white text-black hover:bg-neutral-200'
                  : 'bg-black text-white hover:bg-neutral-800 shadow-md'
              }`}
            >
              <span>CONTACT US</span>
              <ArrowUpRight className={`w-3.5 h-3.5 ${navOnDark ? 'text-black' : 'text-white'}`} />
            </button>
            <button ref={menuButton} type="button" aria-controls="section-menu" aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)}
              className="grid size-11 place-items-center lg:hidden">
              {menuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        <nav id="section-menu" aria-label="Page sections" hidden={!menuOpen} className="lg:hidden">
          {sections.map(item => <button key={item.id} onClick={() => scrollToSection(item.id)}>{item.label}</button>)}
          <button onClick={() => { menuButton.current?.focus(); setMenuOpen(false); setContactOpen(true); }}>Contact us ↗</button>
        </nav>
      </header>

      {/* ============================================================ */}
      {/* FIXED LETTERS LAYER — sits on top of everything, GSAP moves it */}
      {/* ============================================================ */}
      <div
        ref={lettersWrapperRef}
        className={`fixed inset-0 z-[60] flex items-center justify-center pointer-events-none will-change-transform transition-colors duration-300 ${
          navOnDark ? 'text-white' : 'text-black hero-halo'
        }`}
      >
        <div className="ats-wordmark flex w-full items-baseline justify-between gap-[2.5vw] px-4 sm:px-6 md:px-10">
          {/* "Any" */}
          <span className="hero-letter opacity-0 inline-flex items-baseline leading-none text-current select-none">
            <span className="hero-capital font-syne font-bold text-[clamp(3rem,19vw,22rem)] leading-none">
              A
            </span>
            <span className="hero-lowercase uppercase font-syne font-light text-[clamp(0.8rem,5vw,5.75rem)] leading-none tracking-wide" style={{ marginLeft: '-0.05em', transformOrigin: 'left baseline' }}>
              ny
            </span>
          </span>
          {/* "Things" */}
          <span className="hero-letter opacity-0 inline-flex items-baseline leading-none text-current select-none">
            <span className="hero-capital font-syne font-bold text-[clamp(3rem,19vw,22rem)] leading-none">
              T
            </span>
            <span className="hero-lowercase uppercase font-syne font-light text-[clamp(0.8rem,5vw,5.75rem)] leading-none tracking-wide" style={{ marginLeft: 'calc(clamp(3rem, 19vw, 22rem) * -0.24)', transformOrigin: 'left baseline' }}>
              hings
            </span>
          </span>
          {/* "Solution" */}
          <span className="hero-letter opacity-0 inline-flex items-baseline leading-none text-current select-none">
            <span className="hero-capital font-syne font-bold text-[clamp(3rem,19vw,22rem)] leading-none">
              S
            </span>
            <span className="hero-lowercase uppercase font-syne font-light text-[clamp(0.8rem,5vw,5.75rem)] leading-none tracking-wide" style={{ marginLeft: '-0.05em', transformOrigin: 'left baseline' }}>
              olution
            </span>
          </span>
        </div>
      </div>

      {/* HERO SECTION — 100vh trigger zone (scroll trigger area) */}
      <section
        ref={heroRef}
        className="relative z-0 h-screen w-full overflow-hidden"
      >
        {/* Scattered floating images — drift slowly, nudge with the cursor */}
        <FloatingImagesBackground className="z-0" />

        {/* Soft center wash so the headline stays readable over the images */}
        <div
          className="absolute inset-0 z-[1] h-full w-full pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 58% 42% at 50% 50%, rgba(250,249,247,0.78) 0%, rgba(250,249,247,0.28) 55%, rgba(250,249,247,0) 78%)',
          }}
        />

        {/* Keep the heading in the document while the wordmark docks. */}
        <h1 className="hero-halo pointer-events-none absolute left-0 right-0 top-24 z-[65] mx-auto max-w-[820px] px-6 text-center font-syne text-lg font-medium leading-[1.25] text-neutral-900 sm:text-xl md:top-28 md:px-12 md:text-2xl">
          Any Things Solution — a tech agency that solves business problems with technology
        </h1>
        <div className="hero-secondary-ui absolute inset-0 z-[65] pointer-events-none">
          <button
            title="Scroll to explore"
            onClick={() => scrollToSection('services')}
            className="hero-explore pointer-events-auto absolute bottom-6 right-6 md:bottom-8 md:right-12 z-10 flex items-center justify-center w-10 h-10 rounded-lg bg-white/90 hover:bg-white border border-neutral-200 text-neutral-800 transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer shadow-sm"
          >
            <ArrowDown className="w-4 h-4" />
          </button>

          {/* CTA — bottom center */}
          <div className="hero-contact absolute bottom-10 left-0 right-0 md:bottom-14 flex justify-center">
            <button
              onClick={() => setContactOpen(true)}
              className="pointer-events-auto inline-flex items-center gap-2.5 bg-black hover:bg-neutral-800 text-white text-xs font-mono-custom uppercase font-bold tracking-widest px-8 py-3.5 rounded-full transition-all duration-200 hover:scale-105 active:scale-95 shadow-[0_8px_24px_rgba(0,0,0,0.25)] cursor-pointer"
            >
              <span>Let&apos;s talk growth</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-white" />
            </button>
          </div>
        </div>
      </section>

      <GridTransitionSection isLoading={isLoading} />

      {/* ============================================================ */}
      {/* SERVICES SECTION */}
      {/* ============================================================ */}
      <section ref={servicesRef} id="services" className="relative z-10 bg-black text-white px-6 py-16 md:px-12 md:py-24">
        <div className="relative mx-auto w-full max-w-[1400px]">
          <div className="mb-10 md:mb-14">
            <p data-reveal className="mb-3 font-mono-custom text-[10px] uppercase tracking-[0.4em] text-white/70">
              II — Services
            </p>
            <div className="relative mb-8 md:mb-10">
              <div data-rule-line className="h-px w-full bg-white/20" />
            </div>
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
              <h2
                data-reveal
                className="font-syne text-[clamp(2.4rem,6vw,4.8rem)] font-semibold leading-[0.95] tracking-tight text-white lg:col-span-8"
              >
                Digital solutions
                <br />
                <span className="italic font-normal text-white/90">that grow.</span>
              </h2>
              <p
                data-reveal
                className="max-w-[28rem] font-sans text-sm md:text-[15px] leading-relaxed text-white/70 lg:col-span-4 lg:mb-2 lg:text-right"
              >
                Custom software, mobile apps, and intelligent systems built to solve real business problems — engineered to scale from day one.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5 lg:grid-cols-3">
            {[
              {
                icon: Globe,
                title: 'Software & Digital Products',
                desc: 'Custom software and digital products built to solve the business problem — not to add another tool to the stack.',
                tag: 'PRODUCT',
                slug: 'software-development-raipur',
              },
              {
                icon: Smartphone,
                title: 'Mobile App Development',
                desc: 'Native and cross-platform iOS & Android product apps with sharp UI, smooth motion, and room to scale.',
                tag: 'MOBILE',
                slug: 'app-development-raipur',
              },
              {
                icon: Bot,
                title: 'AI Solutions',
                desc: 'AI systems, automation, and creatives that shift work from people to software — directed by humans.',
                tag: 'AI POWERED',
                slug: 'business-automation',
              },
              {
                icon: BarChart3,
                title: 'Web Design & Development',
                desc: 'Modern sites and web apps from landing pages to full-stack products that load fast and convert.',
                tag: 'WEB',
                slug: 'website-development-raipur',
              },
              {
                icon: Palette,
                title: 'Branding & UI/UX',
                desc: 'Identity systems and product UX so the technology feels inevitable to use.',
                tag: 'DESIGN',
                slug: 'ui-ux-design',
              },
              {
                icon: Presentation,
                title: 'Growth Systems',
                desc: 'SEO, analytics, and campaigns run on the same tech that built the product — so growth is a system, not a vendor.',
                tag: 'GROWTH',
                slug: 'seo-raipur',
              },
            ].map((service, i) => {
              const Icon = service.icon;
              return (
                <article
                  key={service.title}
                  data-service-card
                  className="group relative flex flex-col border border-white/20 bg-[#101313] p-6 transition-colors hover:border-brand focus-within:border-brand md:p-7"
                >
                  <span className="absolute left-0 top-0 h-full w-[2px] origin-top scale-y-0 bg-brand transition-transform duration-500 group-hover:scale-y-100" />
                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center border border-white/15 bg-white/5 text-white transition-colors duration-300 group-hover:border-brand group-hover:bg-brand">
                      <Icon className="size-5 group-hover:text-black" />
                    </div>
                    <span className="font-mono-custom text-[10px] uppercase tracking-[0.28em] text-white/70">
                      ({String(i + 1).padStart(2, '0')}) {service.tag}
                    </span>
                  </div>
                  <h3 className="font-syne text-xl font-semibold tracking-tight text-white md:text-2xl">
                    {service.title}
                  </h3>
                  <p className="mt-4 mb-5 text-sm leading-relaxed text-white/70">
                    {service.desc}
                  </p>
                  <ServiceFlow slug={service.slug} />
                  <div className="flex items-center gap-2 pt-6 font-mono-custom text-xs uppercase tracking-[0.14em] text-[#89d8dc] group-hover:text-white">
                    <a href={`/${service.slug}`} aria-label={`Learn more about ${service.title}`} className="after:absolute after:inset-0">Learn more</a>
                    <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <OfferSections />

      {/* ============================================================ */}
      {/* ABOUT SECTION */}
      {/* ============================================================ */}
      <section ref={aboutRef} id="about" className="relative z-10 bg-[#F4F4F4] text-[#111111]">
        <div className="relative px-6 pt-16 pb-6 md:px-12 md:pt-20 md:pb-8">
          <div className="mx-auto w-full max-w-[1400px]">
            <div className="mb-8 flex flex-col gap-4 md:mb-10 md:flex-row md:items-end md:justify-between">
              <h2
                data-reveal
                className="font-syne text-[clamp(2.4rem,6vw,4.8rem)] font-semibold leading-[0.95] tracking-tight text-[#111111]"
              >
                About the shift
                <br />
                <span className="italic font-normal text-[#111111]/80">we grow.</span>
              </h2>
              <p
                data-reveal
                className="max-w-[16rem] font-mono-custom text-[9px] uppercase leading-relaxed tracking-[0.22em] text-[#111111]/60 md:text-right"
              >
                Any Things Solution creates digital paths for businesses &amp; people desiring a shift. Working worldwide.
              </p>
            </div>

            <div className="relative">
              <p data-reveal className="mb-3 font-mono-custom text-[10px] uppercase tracking-[0.4em] text-[#111111]/70">
                I — Concept
              </p>
              <div data-rule-line className="h-px w-full bg-[#111111]/20" />
            </div>
          </div>
        </div>

        <div id="about-body" className="relative px-6 pb-16 pt-6 md:px-12 md:pb-20 md:pt-8">
          <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
            <h3 className="font-syne text-[clamp(2.4rem,6vw,5.5rem)] font-semibold leading-[0.95] tracking-tight text-[#111111] lg:col-span-8">
              We solve problems
              <br />
              with technology
              <br />
              so your business
              <br />
              can grow.
            </h3>

            <div className="flex flex-col justify-end lg:col-span-4 lg:pb-2">
              <p className="max-w-[34rem] text-[15px] leading-relaxed text-[#111111]/60 lg:ml-auto lg:text-right">
                Any Things Solution is a tech agency. Bring the problem — a product, a platform, an app, a system — and we solve it with technology, so startups and enterprises can grow instead of stitching vendors together.
              </p>
              <p className="mt-5 max-w-[34rem] text-[15px] leading-relaxed text-[#111111]/60 lg:ml-auto lg:text-right">
                Our ATS tech team in Raipur brings designers, developers and strategists together to build your software.
              </p>
              <button
                onClick={() => setContactOpen(true)}
                className="mt-10 inline-flex items-center gap-3 self-start bg-[#111111] px-8 py-3 font-mono-custom text-xs uppercase tracking-[0.28em] text-white transition-transform hover:scale-[1.03] active:scale-95 lg:self-end"
              >
                <span>Get in Touch</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="mx-auto mt-16 grid max-w-[1400px] grid-cols-2 border-t border-[#111111]/15 md:mt-20 md:grid-cols-4">
            {[
              { stat: '150+', label: 'Projects delivered' },
              { stat: '50+', label: 'Happy clients' },
              { stat: '12+', label: 'Team members' },
              { stat: '3+', label: 'Years experience' },
            ].map((item, i) => (
              <div
                key={item.label}
                className={`px-4 py-8 md:px-8 ${i !== 0 ? 'border-l border-[#111111]/15' : ''}`}
              >
                <span className="block font-syne text-[clamp(2.2rem,5vw,4rem)] font-semibold leading-none tracking-tight text-[#111111]">
                  {item.stat}
                </span>
                <p className="mt-4 font-mono-custom text-[10px] uppercase tracking-[0.28em] text-[#111111]/70">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div
          data-about-marquee
          className="relative w-full overflow-hidden bg-[#111111] py-16 md:py-24"
        >
          <div className="absolute left-0 right-0 top-0">
            <div className="h-px w-full bg-white/20" />
          </div>

          <div className="flex overflow-hidden whitespace-nowrap">
            <div className="about-marquee-left flex w-max items-baseline font-syne text-[clamp(3.2rem,10vw,8rem)] font-semibold italic uppercase leading-[0.9] tracking-tight text-white">
              {[0, 1].map((loop) => (
                <span key={`serif-${loop}`} className="flex shrink-0 items-baseline" aria-hidden={loop === 1}>
                  {['Perspective', 'Growth', 'Boundary', 'Intelligence', 'Craft'].map((word) => (
                    <span key={`${loop}-${word}`} className="px-[0.14em]">
                      {word}
                      <span className="text-white/30"> — </span>
                    </span>
                  ))}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-2 flex overflow-hidden whitespace-nowrap">
            <div className="about-marquee-right flex w-max items-baseline font-sans text-[clamp(2.2rem,7vw,5.5rem)] font-medium uppercase leading-[0.9] tracking-tight text-white">
              {[0, 1].map((loop) => (
                <span key={`sans-${loop}`} className="flex shrink-0 items-baseline" aria-hidden={loop === 1}>
                  {['Digital Experience', 'Any Things Solution', 'Virtual Products', 'AI Ads', 'Mobile Apps'].map((word) => (
                    <span key={`${loop}-${word}`} className="px-[0.16em]">
                      {word}
                      <span className="text-white/30"> — </span>
                    </span>
                  ))}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <TiltPortfolioSection />

      <ClientSatisfactionSection />

      <CaseStudiesSection />

      <footer className="site-footer-grid relative z-10 overflow-x-hidden bg-black text-white">
        <div className="gts-film-grain pointer-events-none absolute inset-0" aria-hidden="true" />

        <div className="relative mx-auto w-full max-w-[1400px] px-6 pt-16 md:px-12 md:pt-20">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-6">
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex cursor-pointer items-center lg:col-span-2"
              aria-label="Any Things Solution home"
            >
              <img
                src="/nav-logo-light.png"
                alt="ATS Any Things Solution"
                className="h-20 w-auto md:h-24"
              />
            </button>

            <nav className="flex flex-nowrap items-center gap-x-4 overflow-x-auto font-mono-custom text-[10px] uppercase tracking-[0.2em] text-white/70 sm:gap-x-5 sm:text-[11px] sm:tracking-[0.24em] lg:col-span-6 lg:justify-center">
              {[
                { label: 'Home', id: null },
                { label: 'Services', id: 'services' },
                { label: 'Work', id: 'method' },
                { label: 'About', id: 'about' },
                { label: 'Portfolio', id: 'portfolio' },
                { label: 'Clients', id: 'clients' },
                { label: 'Stories', id: 'stories' },
                { label: 'Contact', id: 'contact' },
              ].map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => {
                    if (!item.id) window.scrollTo({ top: 0, behavior: 'smooth' });
                    else if (item.id === 'contact') setContactOpen(true);
                    else scrollToSection(item.id);
                  }}
                  className="shrink-0 cursor-pointer transition-colors hover:text-white"
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <form
              className="lg:col-span-4 lg:justify-self-end lg:max-w-[22rem]"
              onSubmit={(e) => {
                e.preventDefault();
                setInitialEmail(String(new FormData(e.currentTarget).get('project-email') || ''));
                setContactOpen(true);
              }}
            >
              <p className="font-syne text-xl font-semibold uppercase leading-[0.95] tracking-tight md:text-2xl">
                Have a
                <br />
                problem?
                <br />
                Let&apos;s talk
              </p>
              <label className="mt-6 flex items-center gap-2 rounded-full bg-white py-1.5 pl-5 pr-1.5">
                <span className="sr-only">Email to start a project</span>
                <input
                  type="email"
                  name="project-email"
                  autoComplete="email"
                  placeholder="YOUR EMAIL"
                  className="min-w-0 flex-1 bg-transparent font-mono-custom text-[11px] uppercase tracking-[0.22em] text-black placeholder:text-black/45 outline-none"
                />
                <button
                  type="submit"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-black text-white transition-transform hover:scale-105"
                  aria-label="Continue to project enquiry"
                >
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>
              </label>
              <a data-placement="home" className="mt-4 inline-flex py-2 text-sm underline underline-offset-4" href="https://wa.me/916261870100?text=Hello%20ATS%2C%20can%20we%20discuss%20my%20project%3F">Discuss your project on WhatsApp ↗</a>
            </form>
          </div>
        </div>

        <div className="relative w-full px-4 py-10 md:px-6 md:py-14">
          <nav aria-label="Products and custom development" className="mb-7 flex flex-wrap justify-center gap-x-6 gap-y-3 font-mono-custom text-xs uppercase tracking-widest text-white/75">
            <a href="/products">Our products</a>
            <a href="/guides">Guides</a>
            <a href="/tools">Free tools</a>
            <a href="/clinic-management-software">Clinic software</a>
            <a href="/krishi-udhar">Krishi Udhar</a>
            <a href="/products#custom">Custom development</a>
          </nav>
          <p className="site-footer-mark mx-auto w-full max-w-[100%] whitespace-nowrap text-center font-syne text-[clamp(1.25rem,7.1vw,8.6rem)] font-bold uppercase not-italic leading-none tracking-[-0.045em] text-white/90">
            Any Things Solution
          </p>
        </div>

        <div className="relative mx-auto flex w-full max-w-[1400px] flex-col gap-6 px-6 pb-10 md:flex-row md:items-end md:justify-between md:px-12 md:pb-12">
          <p className="font-mono-custom text-[10px] uppercase tracking-[0.22em] text-white/70">
            © 2026 Any Things Solution / All rights reserved
          </p>
          <div className="flex flex-nowrap items-center gap-4 font-mono-custom text-[10px] uppercase tracking-[0.22em] text-white/70 md:text-center">
            <a
              href="/privacy-policy"
              onClick={(event) => {
                if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                event.preventDefault();
                navigate('/privacy-policy');
              }}
              className="transition-colors hover:text-white cursor-pointer"
            >
              Privacy policy
            </a>
            <span className="underline decoration-white/30 underline-offset-4">Terms of use</span>
          </div>
          <div className="flex items-center gap-2">
            {[
              {
                name: 'Facebook',
                href: 'https://www.facebook.com/people/Ats-Ats/pfbid0sDNwNke59QjeXPTKnUM7RT6mVWtERfyhgTbRmudC1q3iiuyUrKyKKmpTKCHb7mbFl/',
                Icon: Facebook,
              },
              {
                name: 'Instagram',
                href: 'https://www.instagram.com/anythingssolution',
                Icon: Instagram,
              },
              {
                name: 'Twitter',
                href: 'https://x.com/AnythingsSol',
                Icon: Twitter,
              },
              {
                name: 'LinkedIn',
                href: 'https://www.linkedin.com/in/anythingssolution',
                Icon: Linkedin,
              },
              {
                name: 'GitHub',
                href: 'https://github.com/anythingssolution',
                Icon: Github,
              },
            ].map(({ name, href, Icon }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
                className="group relative grid size-10 place-items-center text-brand transition-colors hover:text-white"
              >
                <Icon className="h-5 w-5 md:h-6 md:w-6" strokeWidth={1.75} />
                <span className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-2 -translate-x-1/2 whitespace-nowrap rounded-sm bg-white px-2 py-1 font-mono-custom text-[9px] uppercase tracking-[0.18em] text-black opacity-0 transition-opacity duration-150 group-hover:opacity-100">
                  {name}
                </span>
              </a>
            ))}
          </div>
          <p className="font-mono-custom text-[10px] uppercase tracking-[0.22em] text-white/70 md:text-right">
            India · Working worldwide
          </p>
        </div>
      </footer>

      <ContactModal initialEmail={initialEmail} isOpen={contactOpen} onClose={() => { setContactOpen(false); setInitialEmail(''); }} />

    </div>
  );
};
