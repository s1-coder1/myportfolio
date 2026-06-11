import { useState, useEffect } from 'react';

const LANGS = ['en', 'ru', 'uz'];

export default function Navbar({ t, theme, toggleTheme, lang, changeLang }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const sections = ['expertise', 'about', 'experience', 'projects', 'contact'];

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'dark:bg-carbon-950/95 bg-white/95 backdrop-blur-xl border-b dark:border-carbon-700/40 border-slate-200/60 shadow-2xl'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Brand */}
          <div className="flex items-center gap-3 cursor-pointer group" onClick={() => scrollTo('hero')}>
            <div className="w-9 h-9 rounded-sm bg-accent flex items-center justify-center text-white font-display font-bold text-sm tracking-widest2 transition-all duration-300 group-hover:scale-105 group-hover:shadow-[0_0_20px_rgba(99,102,241,0.5)]">
              {t.nav.brandSub}
            </div>
            <span className="font-display font-semibold text-sm lg:text-base tracking-wide dark:text-white text-carbon-900 hidden sm:block">
              {t.nav.brand}
            </span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {t.nav.links.map((link, i) => (
              <button
                key={i}
                onClick={() => scrollTo(sections[i])}
                className="font-body text-sm font-medium dark:text-slate-400 text-slate-500 hover:dark:text-white hover:text-carbon-900 tracking-wide transition-colors duration-200 relative group"
              >
                {link}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-accent transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
          </nav>

          {/* Controls */}
          <div className="flex items-center gap-3">
            {/* Lang switcher */}
            <div className="relative">
              <button
                onClick={() => setLangOpen(!langOpen)}
                className="font-mono text-xs font-medium dark:text-slate-400 text-slate-500 hover:dark:text-white hover:text-carbon-900 uppercase tracking-widest2 px-3 py-1.5 rounded border dark:border-carbon-600 border-slate-200 hover:dark:border-carbon-500 hover:border-slate-300 transition-all duration-200 flex items-center gap-1.5"
              >
                {lang}
                <svg className={`w-3 h-3 transition-transform duration-200 ${langOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {langOpen && (
                <div className="absolute top-full right-0 mt-2 dark:bg-carbon-800 bg-white border dark:border-carbon-600 border-slate-200 rounded shadow-xl overflow-hidden z-50">
                  {LANGS.map(l => (
                    <button
                      key={l}
                      onClick={() => { changeLang(l); setLangOpen(false); }}
                      className={`block w-full px-4 py-2 font-mono text-xs uppercase tracking-widest2 text-left transition-colors duration-150 ${
                        l === lang
                          ? 'bg-accent text-white'
                          : 'dark:text-slate-300 text-slate-600 hover:dark:bg-carbon-700 hover:bg-slate-50'
                      }`}
                    >
                      {l}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="w-9 h-9 flex items-center justify-center rounded border dark:border-carbon-600 border-slate-200 hover:dark:border-carbon-500 hover:border-slate-300 dark:text-slate-400 text-slate-500 hover:dark:text-white hover:text-carbon-900 transition-all duration-200"
            >
              {theme === 'dark' ? (
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707M17.657 17.657l-.707-.707M6.343 6.343l-.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z" />
                </svg>
              ) : (
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              )}
            </button>

            {/* CTA */}
            <button
              onClick={() => scrollTo('contact')}
              className="hidden lg:flex items-center gap-2 px-5 py-2 bg-accent hover:bg-accent-muted text-white font-body text-sm font-medium rounded transition-all duration-200 hover:shadow-[0_0_20px_rgba(99,102,241,0.35)]"
            >
              {t.nav.cta}
            </button>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden w-9 h-9 flex flex-col items-center justify-center gap-1.5 dark:text-slate-300 text-slate-600"
            >
              <span className={`block h-px w-5 dark:bg-slate-300 bg-slate-600 transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-1.5' : ''}`} />
              <span className={`block h-px w-5 dark:bg-slate-300 bg-slate-600 transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
              <span className={`block h-px w-5 dark:bg-slate-300 bg-slate-600 transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-1.5' : ''}`} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`lg:hidden transition-all duration-300 overflow-hidden ${menuOpen ? 'max-h-80' : 'max-h-0'}`}>
        <div className="dark:bg-carbon-900 bg-white border-t dark:border-carbon-700 border-slate-100 px-6 py-4 flex flex-col gap-4">
          {t.nav.links.map((link, i) => (
            <button
              key={i}
              onClick={() => scrollTo(sections[i])}
              className="font-body text-sm font-medium dark:text-slate-300 text-slate-600 text-left tracking-wide"
            >
              {link}
            </button>
          ))}
          <button
            onClick={() => { scrollTo('contact'); setMenuOpen(false); }}
            className="mt-2 px-5 py-2.5 bg-accent text-white font-body text-sm font-medium rounded text-center"
          >
            {t.nav.cta}
          </button>
        </div>
      </div>

      {/* Click outside lang dropdown */}
      {langOpen && (
        <div className="fixed inset-0 z-40" onClick={() => setLangOpen(false)} />
      )}
    </header>
  );
}
