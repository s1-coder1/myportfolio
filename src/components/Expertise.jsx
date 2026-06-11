import { useRef, useEffect } from 'react';

function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add('is-visible'); obs.disconnect(); } },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

function Card({ card, delay }) {
  const ref = useReveal();
  return (
    <div
      ref={ref}
      className="reveal-card group p-8 rounded-lg border dark:border-carbon-700 border-slate-200 dark:bg-carbon-900 bg-white hover:dark:border-accent/40 hover:border-accent/40 transition-all duration-500 hover:shadow-[0_8px_40px_rgba(99,102,241,0.08)] cursor-default"
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="text-2xl mb-5 dark:text-accent text-accent font-mono">{card.icon}</div>
      <h3 className="font-display font-bold text-lg dark:text-white text-carbon-900 mb-3 tracking-tight">
        {card.title}
      </h3>
      <p className="font-body text-sm dark:text-slate-400 text-slate-500 leading-relaxed mb-5">
        {card.desc}
      </p>
      <div className="flex flex-wrap gap-2">
        {card.tags.map(tag => (
          <span
            key={tag}
            className="px-2.5 py-1 text-xs font-mono dark:bg-carbon-800 bg-slate-50 dark:text-slate-400 text-slate-500 rounded border dark:border-carbon-600 border-slate-200"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Expertise({ t }) {
  const titleRef = useReveal();

  return (
    <section id="expertise" className="py-24 lg:py-32 dark:bg-carbon-950 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div ref={titleRef} className="reveal-up max-w-2xl mb-16">
          <p className="font-mono text-xs tracking-widest2 uppercase text-accent mb-4">
            {t.expertise.eyebrow}
          </p>
          <h2 className="font-display font-black text-4xl lg:text-5xl dark:text-white text-carbon-900 tracking-tight mb-4">
            {t.expertise.title}
          </h2>
          <p className="font-body text-base dark:text-slate-400 text-slate-500 leading-relaxed">
            {t.expertise.subtitle}
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
          {t.expertise.cards.map((card, i) => (
            <Card key={i} card={card} delay={i * 80} />
          ))}
        </div>
      </div>

      <style>{`
        .reveal-card, .reveal-up {
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 0.6s ease, transform 0.6s ease;
        }
        .reveal-card.is-visible, .reveal-up.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>
    </section>
  );
}
