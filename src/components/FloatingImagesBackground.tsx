import React, { useEffect, useRef } from 'react';

const count = 32;
const cycle = 11;
const cards = Array.from({ length: count }, (_, i) => {
  const angle = i * Math.PI * (3 - Math.sqrt(5));
  const portrait = i % 3 !== 1;
  return {
    src: '/hero-photos/hero-' + String(i % 16 + 1).padStart(2, '0') + '.webp',
    style: {
      width: portrait ? 88 : 118,
      height: portrait ? 114 : 78,
      '--from-x': Math.cos(angle) * 10 + 'vw',
      '--from-y': Math.sin(angle) * 9 + 'vh',
      '--to-x': Math.cos(angle) * 72 + 'vw',
      '--to-y': Math.sin(angle) * 66 + 'vh',
      '--tilt': ((i % 7) - 3) * 2.2 + 'deg',
      animationDelay: -(i / count) * cycle + 's',
      animationDuration: cycle + 's',
    } as React.CSSProperties,
  };
});

export function FloatingImagesBackground({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const layer = ref.current!;
    const pointer = window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)');
    let frame = 0;
    let visible = true;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      layer.classList.toggle('is-paused', !visible);
    });
    observer.observe(layer);

    // Move one layer for parallax instead of running a spring for each axis of every card.
    const move = (event: MouseEvent) => {
      if (!visible || frame || !pointer.matches) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const x = (event.clientX / window.innerWidth - 0.5) * 28;
        const y = (event.clientY / window.innerHeight - 0.5) * 28;
        layer.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)';
      });
    };
    window.addEventListener('mousemove', move, { passive: true });
    return () => {
      window.removeEventListener('mousemove', move);
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      <div ref={ref} className="hero-flight absolute inset-0">
        {cards.map(({ src, style }, i) => (
          <img key={i} src={src} style={style} alt="" draggable={false}
            loading="lazy" decoding="async" fetchPriority="low"
            className="absolute left-1/2 top-1/2 rounded-lg object-cover shadow-[0_12px_28px_-12px_rgba(0,0,0,0.28)]" />
        ))}
      </div>
    </div>
  );
}
