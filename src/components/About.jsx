import { useRef, useEffect } from 'react';

function useReveal(threshold = 0.1) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add('is-visible'); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

export default function About({ t }) {
  const left = useReveal();
  const right = useReveal();
  const stats = useReveal();
  const quote = useReveal();

  return (
    <section id="about" className="py-24 lg:py-32 dark:bg-carbon-900 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Eyebrow */}
        <div className="flex items-center gap-4 mb-16">
          <span className="font-mono text-xs tracking-widest2 uppercase text-accent">{t.about.eyebrow}</span>
          <span className="flex-1 h-px dark:bg-carbon-700 bg-slate-100 max-w-xs" />
        </div>

        {/* Main grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 mb-20">
          {/* Left — Title */}
          <div ref={left} className="reveal-left">
            <h2 className="font-display font-black text-4xl lg:text-5xl xl:text-6xl dark:text-white text-carbon-900 tracking-tight leading-[1.1]">
              {t.about.title}
            </h2>

            {/* Photo placeholder — stylized */}
            <div className="mt-10 relative">
              <div className="aspect-[4/3] rounded-lg overflow-hidden dark:bg-carbon-800 bg-slate-100 relative">
                <div
                  className="absolute inset-0"
                  style={{
                    background: 'linear-gradient(135deg, rgba(99,102,241,0.15) 0%, rgba(168,85,247,0.1) 50%, rgba(201,168,76,0.08) 100%)',
                  }}
                />
                {/* Abstract visual identity */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div
                      className="font-display font-black text-8xl lg:text-9xl tracking-tight select-none"
                      style={{
                        background: 'linear-gradient(135deg, rgba(99,102,241,0.3) 0%, rgba(168,85,247,0.2) 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                      }}
                    >
                      BR
                    </div>
                    <p className="font-mono text-xs tracking-widest2 uppercase dark:text-carbon-500 text-slate-300 mt-2">
                      Bobur Rahimjanov
                    </p>
                  </div>
                </div>
                {/* Corner accents */}
                <div className="absolute top-4 left-4 w-6 h-6">
                  <div className="absolute top-0 left-0 w-full h-px bg-accent opacity-60" />
                  <div className="absolute top-0 left-0 h-full w-px bg-accent opacity-60" />
                </div>
                <div className="absolute bottom-4 right-4 w-6 h-6">
                  <div className="absolute bottom-0 right-0 w-full h-px bg-accent opacity-60" />
                  <div className="absolute bottom-0 right-0 h-full w-px bg-accent opacity-60" />
                </div>
              </div>
            </div>
          </div>

          {/* Right — Body text */}
          <div ref={right} className="reveal-right flex flex-col justify-center gap-5">
            {[t.about.body1, t.about.body2, t.about.body3, t.about.body4].map((para, i) => (
              <p key={i} className="font-body text-sm lg:text-base dark:text-slate-300 text-slate-600 leading-relaxed font-light">
                {para}
              </p>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div ref={stats} className="reveal-up grid grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
          {t.about.stats.map((stat, i) => (
            <div
              key={i}
              className="p-6 rounded-lg dark:bg-carbon-800 bg-slate-50 border dark:border-carbon-700 border-slate-100 text-center"
            >
              <div className="font-display font-black text-4xl dark:text-white text-carbon-900 mb-1">
                {stat.value}
              </div>
              <div className="font-mono text-xs dark:text-slate-500 text-slate-400 tracking-wide uppercase">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Quote */}
        <div ref={quote} className="reveal-up border-l-2 border-accent pl-6 py-2 max-w-2xl">
          <p className="font-display text-lg lg:text-xl dark:text-slate-200 text-carbon-700 italic leading-relaxed font-medium">
            {t.about.quote}
          </p>
        </div>
      </div>

      <style>{`
        .reveal-left, .reveal-right, .reveal-up {
          opacity: 0;
          transition: opacity 0.7s ease, transform 0.7s ease;
        }
        .reveal-left { transform: translateX(-24px); }
        .reveal-right { transform: translateX(24px); }
        .reveal-up { transform: translateY(20px); }
        .reveal-left.is-visible,
        .reveal-right.is-visible,
        .reveal-up.is-visible {
          opacity: 1;
          transform: translate(0);
        }
      `}</style>
    </section>
  );
}
