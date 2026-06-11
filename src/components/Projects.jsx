import { useRef, useEffect, useState } from 'react';

function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add('is-visible'); obs.disconnect(); } },
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

function ProjectCard({ project, statusLabels, index }) {
  const ref = useReveal();
  const [expanded, setExpanded] = useState(false);
  const isLive = project.status === 'live';

  return (
    <div
      ref={ref}
      className="project-card border-b dark:border-carbon-700 border-slate-100 py-10 lg:py-14 transition-all duration-300"
      style={{ transitionDelay: `${index * 60}ms` }}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* Index + Status */}
        <div className="lg:col-span-2 flex lg:flex-col gap-4 lg:gap-3 items-start">
          <span className="font-display font-bold text-5xl lg:text-6xl dark:text-carbon-700 text-slate-200 leading-none select-none">
            {project.id}
          </span>
          <div className="flex items-center gap-2 mt-1">
            <span className={`w-1.5 h-1.5 rounded-full ${isLive ? 'bg-emerald-400' : 'bg-amber-400'}`} />
            <span className={`font-mono text-xs tracking-wide ${isLive ? 'text-emerald-400' : 'text-amber-400'}`}>
              {isLive ? statusLabels.live : statusLabels.inProgress}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="lg:col-span-10">
          <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
            <div>
              <p className="font-mono text-xs tracking-widest2 uppercase dark:text-slate-500 text-slate-400 mb-2">
                {project.category}
              </p>
              <h3 className="font-display font-bold text-2xl lg:text-3xl dark:text-white text-carbon-900 tracking-tight">
                {project.title}
              </h3>
            </div>
          </div>

          <p className="font-body text-base dark:text-accent text-accent font-medium mb-4 leading-snug">
            {project.headline}
          </p>

          <div className={`overflow-hidden transition-all duration-500 ${expanded ? 'max-h-[600px]' : 'max-h-24'}`}>
            <p className="font-body text-sm dark:text-slate-400 text-slate-500 leading-relaxed">
              {project.description}
            </p>
          </div>

          <button
            onClick={() => setExpanded(!expanded)}
            className="mt-3 font-mono text-xs text-accent hover:underline tracking-wide flex items-center gap-1.5"
          >
            {expanded ? '— Show less' : '+ Read full case study'}
          </button>

          {/* Tech stack */}
          <div className="mt-6 flex flex-wrap gap-2">
            {project.tech.map(t => (
              <span
                key={t}
                className="px-3 py-1.5 text-xs font-mono dark:bg-carbon-800 bg-slate-50 dark:text-slate-400 text-slate-500 rounded border dark:border-carbon-600 border-slate-200"
              >
                {t}
              </span>
            ))}
          </div>

          {/* Metrics */}
          <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-3">
            {project.metrics.map((m, i) => (
              <div
                key={i}
                className="px-3 py-2.5 rounded dark:bg-carbon-800/50 bg-slate-50 border dark:border-carbon-700 border-slate-100"
              >
                <span className="font-body text-xs dark:text-slate-300 text-slate-600 leading-snug block">
                  {m}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Projects({ t }) {
  const titleRef = useReveal();

  return (
    <section id="projects" className="py-24 lg:py-32 dark:bg-carbon-950 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div ref={titleRef} className="reveal-title max-w-2xl mb-6">
          <p className="font-mono text-xs tracking-widest2 uppercase text-accent mb-4">
            {t.projects.eyebrow}
          </p>
          <h2 className="font-display font-black text-4xl lg:text-5xl dark:text-white text-carbon-900 tracking-tight mb-4">
            {t.projects.title}
          </h2>
          <p className="font-body text-base dark:text-slate-400 text-slate-500 leading-relaxed">
            {t.projects.subtitle}
          </p>
        </div>

        {/* Project list */}
        <div className="mt-16 border-t dark:border-carbon-700 border-slate-200">
          {t.projects.items.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              statusLabels={t.projects.status}
              index={i}
            />
          ))}
        </div>
      </div>

      <style>{`
        .reveal-title, .project-card {
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 0.6s ease, transform 0.6s ease;
        }
        .reveal-title.is-visible, .project-card.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>
    </section>
  );
}
