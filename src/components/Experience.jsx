import { useRef, useEffect } from 'react';

function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add('exp-visible'); obs.disconnect(); } },
      { threshold: 0.08 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

function CompanyCard({ item, index }) {
  const ref = useReveal();
  const isFounder = item.type === 'Founder';

  return (
    <div
      ref={ref}
      className="exp-card"
      style={{ transitionDelay: `${index * 120}ms` }}
    >
      <div className="relative p-8 lg:p-10 rounded-xl border dark:border-carbon-700 border-slate-200 dark:bg-carbon-900 bg-white overflow-hidden group hover:dark:border-accent/50 hover:border-accent/50 transition-all duration-500 hover:shadow-[0_12px_48px_rgba(99,102,241,0.1)]">
        
        {/* Founder glow accent */}
        {isFounder && (
          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
            style={{
              background: 'radial-gradient(ellipse at top left, rgba(201,168,76,0.06) 0%, transparent 60%)',
            }}
          />
        )}

        {/* Top row */}
        <div className="flex flex-wrap items-start justify-between gap-4 mb-7">
          <div className="flex items-center gap-4">
            {/* Company logo mark */}
            <div
              className={`w-12 h-12 rounded-lg flex items-center justify-center font-display font-black text-lg border transition-all duration-300 group-hover:scale-105 ${
                isFounder
                  ? 'border-gold/40 dark:bg-gold/10 bg-amber-50 text-gold dark:text-gold'
                  : 'border-accent/40 dark:bg-accent/10 bg-indigo-50 text-accent'
              }`}
            >
              {item.company.slice(0, 2).toUpperCase()}
            </div>
            <div>
              <h3 className="font-display font-bold text-xl lg:text-2xl dark:text-white text-carbon-900 tracking-tight">
                {item.company}
              </h3>
              <p className="font-body text-sm dark:text-slate-400 text-slate-500 mt-0.5">
                {item.role}
              </p>
            </div>
          </div>  

          <div className="flex flex-col items-end gap-2">
            {/* Founder / Employee badge */}
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono tracking-wide border ${
                isFounder
                  ? 'border-gold/40 dark:bg-gold/10 bg-amber-50 text-gold'
                  : 'border-accent/40 dark:bg-accent/10 bg-indigo-50 text-accent'
              }`}
            >
              {isFounder ? (
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ) : (
                <span className="w-1.5 h-1.5 rounded-full bg-current" />
              )}
              {item.badge}
            </span>

            {/* Period */}
            <span className="font-mono text-xs dark:text-carbon-500 text-slate-400 tracking-wide">
              {item.period}
            </span>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px dark:bg-carbon-700 bg-slate-100 mb-6" />

        {/* Description */}
        <p className="font-body text-sm dark:text-slate-300 text-slate-600 leading-relaxed mb-7">
          {item.description}
        </p>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-2">
          {item.tech.map(tag => (
            <span
              key={tag}
              className="px-2.5 py-1 text-xs font-mono dark:bg-carbon-800 bg-slate-50 dark:text-slate-400 text-slate-500 rounded border dark:border-carbon-600 border-slate-200"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Founder indicator bar */}
        {isFounder && (
          <div className="absolute left-0 top-8 bottom-8 w-0.5 rounded-r bg-gold opacity-60" />
        )}
      </div>
    </div>
  );
}

export default function Experience({ t }) {
  const titleRef = useReveal();

  return (
    <section id="experience" className="py-24 lg:py-32 dark:bg-carbon-950 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div ref={titleRef} className="exp-card max-w-2xl mb-16">
          <p className="font-mono text-xs tracking-widest2 uppercase text-accent mb-4">
            {t.experience.eyebrow}
          </p>
          <h2 className="font-display font-black text-4xl lg:text-5xl dark:text-white text-carbon-900 tracking-tight mb-4">
            {t.experience.title}
          </h2>
          <p className="font-body text-base dark:text-slate-400 text-slate-500 leading-relaxed">
            {t.experience.subtitle}
          </p>
        </div>

        {/* Timeline visual + cards */}
        <div className="relative">
          {/* Vertical line — desktop */}
          <div className="hidden lg:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px dark:bg-carbon-700 bg-slate-200" />

          <div className="flex flex-col gap-8">
            {t.experience.items.map((item, i) => (
              <div
                key={i}
                className={`relative lg:grid lg:grid-cols-2 lg:gap-12 ${i % 2 === 0 ? '' : 'lg:[&>div]:col-start-2'}`}
              >
                {/* Timeline dot — desktop */}
                <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 top-10 w-4 h-4 rounded-full border-2 border-accent dark:bg-carbon-950 bg-slate-50 z-10 items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                </div>

                {/* Card — alternates left/right on desktop */}
                <div className={i % 2 === 0 ? 'lg:col-start-1' : 'lg:col-start-2'}>
                  <CompanyCard item={item} index={i} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .exp-card {
          opacity: 0;
          transform: translateY(24px);
          transition: opacity 0.65s ease, transform 0.65s ease;
        }
        .exp-card.exp-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>
    </section>
  );
}
