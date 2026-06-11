import { useTheme, useLang } from './hooks/useSettings';
import { translations } from './data/translations';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Expertise from './components/Expertise';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import { Contact, Footer } from './components/ContactFooter';

export default function App() {
  const { theme, toggle: toggleTheme } = useTheme();
  const { lang, changeLang } = useLang();
  const t = translations[lang];

  return (
    <div className="min-h-screen dark:text-white text-carbon-900 font-body antialiased">
      <Navbar
        t={t}
        theme={theme}
        toggleTheme={toggleTheme}
        lang={lang}
        changeLang={changeLang}
      />
      <main>
        <Hero t={t} />
        <Expertise t={t} />
        <About t={t} />
        <Experience t={t} />
        <Projects t={t} />
        <Contact t={t} />
      </main>
      <Footer t={t} />
    </div>
  );
}
