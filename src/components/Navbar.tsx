import { FileText, Globe, Moon, Sun, Terminal } from 'lucide-react';
import { GitHubIcon as Github } from './GitHubIcon';
import { PROFILE, type Lang } from '../data/portfolioData';
import type { Theme } from '../App';

interface NavbarProps {
  lang: Lang;
  theme: Theme;
  onToggleLang: () => void;
  onToggleTheme: () => void;
}

export default function Navbar({ lang, theme, onToggleLang, onToggleTheme }: NavbarProps) {
  return (
    <header className="fixed top-3 sm:top-4 inset-x-0 z-50 px-3 sm:px-4">
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-3 sm:px-5 py-2 sm:py-2.5 rounded-2xl bg-white/85 dark:bg-slate-950/80 backdrop-blur-xl border border-slate-200/80 dark:border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.08)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.55)] transition-colors">
        <a href="#top" className="flex items-center gap-2.5 sm:gap-3 group shrink-0">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-gradient-to-br from-cyan-400 via-sky-500 to-indigo-500 p-[1.5px]">
            <img
              src={PROFILE.avatar}
              alt={PROFILE.name}
              className="w-full h-full rounded-full object-cover object-top bg-slate-100 dark:bg-slate-950"
            />
          </div>
          <div>
            <div className="font-display font-bold text-xs sm:text-sm tracking-wide text-slate-900 dark:text-white">
              {PROFILE.name}
            </div>
            <div className="text-[10px] sm:text-[11px] font-mono text-sky-800 dark:text-cyan-400 flex items-center gap-1">
              <Terminal className="w-3 h-3" />
              <span>Software Engineer</span>
            </div>
          </div>
        </a>

        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-800 dark:text-slate-300">
          <a href="#featured-projects" className="hover:text-sky-800 dark:hover:text-cyan-300 transition-colors">
            {lang === 'vi' ? 'Dự án' : 'Projects'}
          </a>
          <a href="#skills" className="hover:text-sky-800 dark:hover:text-cyan-300 transition-colors">
            {lang === 'vi' ? 'Kỹ năng' : 'Skills'}
          </a>
          <a href="#experience" className="hover:text-sky-800 dark:hover:text-cyan-300 transition-colors">
            {lang === 'vi' ? 'Kinh nghiệm' : 'Experience'}
          </a>
          <a href="#contact" className="hover:text-sky-800 dark:hover:text-cyan-300 transition-colors">
            {lang === 'vi' ? 'Liên hệ' : 'Contact'}
          </a>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            onClick={onToggleTheme}
            className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/10 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5 text-indigo-800" />}
          </button>

          <button
            onClick={onToggleLang}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/10 border border-slate-200 dark:border-white/10 text-xs font-semibold text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
            title="Switch language"
          >
            <Globe className="w-3.5 h-3.5 text-sky-800 dark:text-cyan-400" />
            <span>{lang.toUpperCase()}</span>
          </button>

          <a
            href={PROFILE.cvUrl[lang]}
            target="_blank"
            rel="noreferrer"
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/30 text-sky-900 dark:text-cyan-200 text-xs font-semibold transition-colors"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>CV</span>
          </a>

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-950 hover:opacity-90 text-xs font-semibold transition-opacity"
          >
            <Github className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">GitHub</span>
          </a>
        </div>
      </nav>
    </header>
  );
}
