import { useRef, useEffect, useState } from 'react';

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

export function Contact({ t }) {
  const [form, setForm] = useState({ name: '', email: '', project: '' });
  const [status, setStatus] = useState('idle'); // idle | submitting | success
  const left = useReveal();
  const right = useReveal();

  // Formspree API orqali emailga yuborish funksiyasi
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.project) return;
    
    setStatus('submitting');

    try {
      const response = await fetch('https://formspree.io/f/xpqejbpo', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.project // 'project' textareasini Formspree xatida 'message' sifatida ko'rsatish
        })
      });

      if (response.ok) {
        setStatus('success');
        setForm({ name: '', email: '', project: '' }); // Formani tozalash
      } else {
        setStatus('idle');
        alert('Xatolik yuz berdi. Qaytadan urinib koʻring.');
      }
    } catch (error) {
      setStatus('idle');
      alert('Tarmoqda xatolik. Internetni tekshiring.');
    }
  };

  return (
    <section id="contact" className="py-24 lg:py-32 dark:bg-carbon-900 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left */}
          <div ref={left} className="reveal-left">
            <p className="font-mono text-xs tracking-widest2 uppercase text-accent mb-5">
              {t.contact.eyebrow}
            </p>
            <h2 className="font-display font-black text-4xl lg:text-5xl dark:text-white text-carbon-900 tracking-tight mb-5">
              {t.contact.title}
            </h2>
            <p className="font-body text-base dark:text-slate-400 text-slate-500 leading-relaxed mb-12">
              {t.contact.subtitle}
            </p>

            {/* Contact links */}
            <div className="flex flex-col gap-6">
              {t.contact.links.map((link, i) => (
                <div key={i} className="flex items-center gap-4">
                  <span className="font-mono text-xs tracking-widest2 uppercase dark:text-slate-500 text-slate-400 w-16">
                    {link.label}
                  </span>
                  <span className="h-px flex-1 dark:bg-carbon-700 bg-slate-100 max-w-8" />
                  <span className="font-body text-sm dark:text-slate-200 text-slate-700 font-medium">
                    {link.handle}
                  </span>
                </div>
              ))}
            </div>

            {/* Location badge */}
            <div className="mt-12 inline-flex items-center gap-3 px-4 py-3 rounded-lg dark:bg-carbon-800 bg-slate-50 border dark:border-carbon-700 border-slate-100">
              <span className="text-base">📍</span>
              <span className="font-mono text-xs dark:text-slate-400 text-slate-500 tracking-wide">
               Namangan, Tashkent, Uzbekistan
              </span>
            </div>
          </div>

          {/* Right — Form */}
          <div ref={right} className="reveal-right">
            {status === 'success' ? (
              <div className="h-full flex items-center justify-center">
                <div className="text-center py-16">
                  <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-5">
                    <svg className="w-8 h-8 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <p className="font-display font-semibold text-xl dark:text-white text-carbon-900 mb-2">Enquiry Received</p>
                  <p className="font-body text-sm dark:text-slate-400 text-slate-500 max-w-xs mx-auto leading-relaxed">
                    {t.contact.form.success}
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div>
                  <label className="block font-mono text-xs tracking-widest2 uppercase dark:text-slate-500 text-slate-400 mb-2">
                    {t.contact.form.name}
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                    required
                    className="w-full px-4 py-3 rounded-lg border dark:border-carbon-600 border-slate-200 dark:bg-carbon-800 bg-slate-50 dark:text-white text-carbon-900 font-body text-sm focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/30 transition-all duration-200 placeholder:dark:text-carbon-500 placeholder:text-slate-300"
                    placeholder="Bobur Rahimjanov"
                  />
                </div>
                <div>
                  <label className="block font-mono text-xs tracking-widest2 uppercase dark:text-slate-500 text-slate-400 mb-2">
                    {t.contact.form.email}
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                    required
                    className="w-full px-4 py-3 rounded-lg border dark:border-carbon-600 border-slate-200 dark:bg-carbon-800 bg-slate-50 dark:text-white text-carbon-900 font-body text-sm focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/30 transition-all duration-200 placeholder:dark:text-carbon-500 placeholder:text-slate-300"
                    placeholder="you@company.com"
                  />
                </div>
                <div>
                  <label className="block font-mono text-xs tracking-widest2 uppercase dark:text-slate-500 text-slate-400 mb-2">
                    {t.contact.form.project}
                  </label>
                  <textarea
                    rows={5}
                    name="message"
                    value={form.project}
                    onChange={e => setForm(f => ({ ...f, project: e.target.value }))}
                    required
                    placeholder={t.contact.form.projectPlaceholder}
                    className="w-full px-4 py-3 rounded-lg border dark:border-carbon-600 border-slate-200 dark:bg-carbon-800 bg-slate-50 dark:text-white text-carbon-900 font-body text-sm focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/30 transition-all duration-200 placeholder:dark:text-carbon-500 placeholder:text-slate-300 resize-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="flex items-center justify-center gap-3 px-8 py-3.5 bg-accent hover:bg-accent-muted disabled:opacity-60 text-white font-body font-medium text-sm rounded-lg transition-all duration-200 hover:shadow-[0_0_24px_rgba(99,102,241,0.35)]"
                >
                  {status === 'submitting' ? (
                    <>
                      <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                      </svg>
                      {t.contact.form.submitting}
                    </>
                  ) : (
                    <>
                      {t.contact.form.submit}
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      <style>{`
        .reveal-left, .reveal-right {
          opacity: 0;
          transition: opacity 0.7s ease, transform 0.7s ease;
        }
        .reveal-left { transform: translateX(-24px); }
        .reveal-right { transform: translateX(24px); }
        .reveal-left.is-visible, .reveal-right.is-visible {
          opacity: 1;
          transform: translateX(0);
        }
      `}</style>
    </section>
  );
}

export function Footer({ t }) {
  return (
    <footer className="py-8 dark:bg-carbon-950 bg-slate-50 border-t dark:border-carbon-800 border-slate-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="font-mono text-xs dark:text-carbon-500 text-slate-400 tracking-wide">
          {t.footer.copy}
        </p>
        <p className="font-mono text-xs dark:text-carbon-600 text-slate-300 tracking-wide">
          {t.footer.sub}
        </p>
      </div>
    </footer>
  );
};