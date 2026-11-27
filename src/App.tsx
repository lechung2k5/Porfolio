import { useEffect, useState } from 'react';
import AnimatedBackdrop from './components/AnimatedBackdrop';
import Navbar from './components/Navbar';
import EngineerPage from './pages/EngineerPage';
import type { Lang } from './data/portfolioData';

export type Theme = 'dark' | 'light';

export function App() {
  const [lang, setLang] = useState<Lang>('vi');
  const [theme, setTheme] = useState<Theme>('dark');

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#03050a] dark:text-slate-100 relative overflow-x-hidden transition-colors duration-300">
      <AnimatedBackdrop theme={theme} />

      <div className="relative z-10">
        <Navbar
          lang={lang}
          theme={theme}
          onToggleLang={() => setLang((prev) => (prev === 'vi' ? 'en' : 'vi'))}
          onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        />
        <EngineerPage lang={lang} theme={theme} />
      </div>
    </div>
  );
}

export default App;
