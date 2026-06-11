import { useEffect, useRef } from 'react';

export default function Hero({ t }) {
  const heroRef = useRef(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    el.classList.add('opacity-100', 'translate-y-0');
  }, []);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden dark:bg-carbon-950 bg-slate-50"
    >
      {/* Grid background */}
      <div className="absolute inset-0 dark:opacity-100 opacity-30">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(rgba(99,102,241,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.04) 1px, transparent 1px)',
            backgroundSize: '64px 64px',
          }}
        />
      </div>

      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(99,102,241,0.08) 0%, transparent 70%)',
          }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(201,168,76,0.05) 0%, transparent 70%)',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-32 text-center">
        {/* Eyebrow */}
        <div className="flex items-center justify-center gap-3 mb-8 opacity-0 animate-[fadeUp_0.7s_ease_0.2s_forwards]">
          <span className="h-px w-8 bg-accent opacity-60" />
          <span className="font-mono text-xs tracking-widest2 uppercase text-accent">
            {t.hero.eyebrow}
          </span>
          <span className="h-px w-8 bg-accent opacity-60" />
        </div>

        {/* Main headline */}
        <div className="mb-6 opacity-0 animate-[fadeUp_0.7s_ease_0.35s_forwards]">
          <h1 className="font-display font-black leading-none tracking-tight">
            <span
              className="block text-5xl sm:text-7xl lg:text-8xl xl:text-9xl dark:text-white text-carbon-900"
            >
              {t.hero.headline1}
            </span>
            <span
              className="block text-5xl sm:text-7xl lg:text-8xl xl:text-9xl mt-1"
              style={{
                background: 'linear-gradient(135deg, #6366f1 0%, #a855f7 50%, #6366f1 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              {t.hero.headline2}
            </span>
            <span
              className="block text-5xl sm:text-7xl lg:text-8xl xl:text-9xl dark:text-white text-carbon-900 mt-1"
            >
              {t.hero.headline3}
            </span>
          </h1>
        </div>

        {/* Subheadline */}
        <p className="max-w-2xl mx-auto font-body text-base lg:text-lg dark:text-slate-400 text-slate-500 leading-relaxed font-light mb-10 opacity-0 animate-[fadeUp_0.7s_ease_0.5s_forwards]">
          {t.hero.subheadline}
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 opacity-0 animate-[fadeUp_0.7s_ease_0.65s_forwards]">
          <button
            onClick={() => scrollToSection('projects')}
            className="px-8 py-3.5 bg-accent hover:bg-accent-muted text-white font-body font-medium text-sm rounded transition-all duration-200 hover:shadow-[0_0_32px_rgba(99,102,241,0.4)] w-full sm:w-auto"
          >
            {t.hero.cta1}
          </button>
          <button
            onClick={() => scrollToSection('contact')}
            className="px-8 py-3.5 border dark:border-carbon-600 border-slate-300 dark:text-slate-300 text-slate-600 hover:dark:border-accent hover:border-accent hover:dark:text-white hover:text-carbon-900 font-body font-medium text-sm rounded transition-all duration-200 w-full sm:w-auto"
          >
            {t.hero.cta2}
          </button>
        </div>

        {/* Badges */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-16 opacity-0 animate-[fadeUp_0.7s_ease_0.8s_forwards]">
          {[t.hero.badge1, t.hero.badge2, t.hero.badge3].map((badge, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full dark:bg-carbon-800 bg-white border dark:border-carbon-600 border-slate-200 dark:text-slate-300 text-slate-600 font-mono text-xs tracking-wide"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              {badge}
            </span>
          ))}
        </div>

        {/* Scroll indicator */}
        <div className="flex flex-col items-center gap-2 opacity-0 animate-[fadeIn_1s_ease_1.2s_forwards]">
          <span className="font-mono text-xs dark:text-carbon-500 text-slate-400 tracking-widest2 uppercase">
            {t.hero.scrollLabel}
          </span>
          <div className="w-px h-10 dark:bg-carbon-600 bg-slate-300 relative overflow-hidden">
            <div className="absolute inset-x-0 top-0 h-1/2 bg-accent animate-[fadeUp_1.5s_ease_infinite]" />
          </div>
        </div>
      </div>

      {/* Decorative corner lines */}
      <div className="absolute top-8 left-8 w-16 h-16 opacity-20 dark:opacity-10">
        <div className="absolute top-0 left-0 w-full h-px dark:bg-accent bg-accent" />
        <div className="absolute top-0 left-0 h-full w-px dark:bg-accent bg-accent" />
      </div>
      <div className="absolute bottom-8 right-8 w-16 h-16 opacity-20 dark:opacity-10">
        <div className="absolute bottom-0 right-0 w-full h-px dark:bg-accent bg-accent" />
        <div className="absolute bottom-0 right-0 h-full w-px dark:bg-accent bg-accent" />
      </div>
    </section>
  );
}
