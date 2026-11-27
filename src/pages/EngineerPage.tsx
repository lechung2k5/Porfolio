import { lazy, Suspense, useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Check,
  CheckCircle2,
  Copy,
  Cpu,
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  FolderGit2,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  Sparkles,
  X,
} from 'lucide-react';
import { GitHubIcon as Github, LinkedInIcon as Linkedin } from '../components/GitHubIcon';
import SpotlightCard from '../components/SpotlightCard';
import TechBadge from '../components/TechBadge';
import {
  APPLIED_TECH_STACKS,
  EDUCATION,
  ENGINEER_CASE_STUDIES,
  ENGINEER_EXPERIENCES,
  ENGINEER_SKILLS,
  OTHER_PROJECTS,
  PROFILE,
  type EngineerCaseStudy,
  type Lang,
} from '../data/portfolioData';
import type { Theme } from '../App';

const Mascot3DStage = lazy(() => import('../components/Mascot3DStage'));

interface EngineerPageProps {
  lang: Lang;
  theme: Theme;
}

export default function EngineerPage({ lang, theme }: EngineerPageProps) {
  const [selectedProject, setSelectedProject] = useState<EngineerCaseStudy | null>(null);
  const [showModalIframe, setShowModalIframe] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [portraitIdx, setPortraitIdx] = useState(0);
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  // Lock body scroll, manage focus & trap Tab inside Modal
  useEffect(() => {
    if (!selectedProject) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 20);

    const onKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
        return;
      }
      if (e.key === 'Tab' && modalRef.current) {
        const focusable = modalRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      lastFocusedRef.current?.focus();
    };
  }, [selectedProject]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const openProjectModal = (project: EngineerCaseStudy, startLive = false) => {
    lastFocusedRef.current = document.activeElement as HTMLElement | null;
    setSelectedProject(project);
    setShowModalIframe(startLive && !!project.liveUrl);
  };

  const handleCardKeyDown = (e: KeyboardEvent<HTMLDivElement>, project: EngineerCaseStudy) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openProjectModal(project, false);
    }
  };

  const isDark = theme === 'dark';

  return (
    <main id="top" className="pt-20 sm:pt-24 pb-16 sm:pb-20 px-3 sm:px-4 max-w-6xl mx-auto space-y-12 sm:space-y-16">
      {/* 1. DRIBBBLE-STYLE HERO BENTO GRID */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Main Intro Bento Tile (8 cols) */}
        <SpotlightCard className="lg:col-span-8 p-5 sm:p-9 flex flex-col justify-between min-h-[290px] sm:min-h-[330px]">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-800 dark:text-emerald-300 text-xs font-mono mb-4 sm:mb-5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>
                {lang === 'vi'
                  ? 'Sẵn sàng thực tập · Full-stack Developer Intern'
                  : 'Available for Internship · Full-stack Developer Intern'}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl md:text-6xl font-display font-bold tracking-tight text-slate-900 dark:text-white leading-[1.08]">
              {PROFILE.name}
            </h1>
            <p className="mt-2 text-base sm:text-xl font-display font-semibold bg-gradient-to-r from-sky-800 via-blue-800 to-indigo-900 dark:from-cyan-300 dark:via-sky-400 dark:to-indigo-400 bg-clip-text text-transparent animate-gradient">
              {PROFILE.engineerTitle[lang]}
            </p>
            <p className="mt-3 sm:mt-4 text-slate-800 dark:text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
              {PROFILE.engineerSummary[lang]}
            </p>
          </div>

          <div className="mt-6 sm:mt-7 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-2.5">
            <a
              href={PROFILE.cvUrl[lang]}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-950 font-semibold text-xs sm:text-sm hover:opacity-90 transition-opacity"
            >
              <FileText className="w-4 h-4" />
              <span>{lang === 'vi' ? 'Xem / Tải CV (PDF)' : 'View / Download CV (PDF)'}</span>
            </a>

            <a
              href="#featured-projects"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/35 text-sky-900 dark:text-cyan-200 font-semibold text-xs sm:text-sm transition-colors"
            >
              <span>{lang === 'vi' ? 'Xem Dự án Tiêu biểu' : 'Explore Projects'}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <button
              onClick={handleCopyEmail}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-white/[0.05] dark:hover:bg-white/[0.1] border border-slate-200 dark:border-white/10 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200 cursor-pointer transition-colors"
            >
              {copiedEmail ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4 text-sky-800 dark:text-cyan-400" />}
              <span>{copiedEmail ? (lang === 'vi' ? 'Đã copy Email!' : 'Copied Email!') : PROFILE.email}</span>
            </button>
          </div>
        </SpotlightCard>

        {/* Right Identity + Glowing Cutout Portrait Bento Tile (4 cols) */}
        <SpotlightCard
          spotlightColor="rgba(34, 211, 238, 0.25)"
          className="lg:col-span-4 p-0 flex flex-col justify-between min-h-[340px] sm:min-h-[360px] overflow-hidden"
        >
          {/* Backlit Cutout Portrait Stage */}
          <div className="relative h-64 sm:h-80 pt-4 px-4 w-full flex items-end justify-center overflow-hidden bg-gradient-to-b from-sky-100 via-cyan-50 to-white dark:bg-none dark:bg-[#050812] transition-colors">
            <div className="absolute top-6 left-1/2 -translate-x-1/2 w-56 h-56 rounded-full bg-gradient-to-tr from-cyan-400/35 via-sky-500/25 to-indigo-500/35 blur-2xl pointer-events-none" />

            <AnimatePresence mode="wait">
              <motion.img
                key={PROFILE.portraits[portraitIdx]}
                src={PROFILE.portraits[portraitIdx]}
                alt={PROFILE.name}
                loading={portraitIdx === 0 ? 'eager' : 'lazy'}
                initial={{ opacity: 0, scale: 0.96, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35 }}
                className="relative z-10 h-full w-auto max-w-full object-contain object-bottom drop-shadow-[0_14px_28px_rgba(14,165,233,0.28)]"
              />
            </AnimatePresence>

            <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-white dark:from-[#080c17] to-transparent z-20 pointer-events-none" />

            <div className="absolute top-3.5 left-3.5 z-20 px-2.5 py-1 rounded-lg bg-white/80 dark:bg-black/55 backdrop-blur-md border border-slate-200 dark:border-white/10 text-[11px] font-mono text-sky-900 dark:text-cyan-300">
              {PROFILE.handle}
            </div>

            <div className="absolute top-3.5 right-3.5 z-20 flex items-center gap-0.5 px-1.5 py-1 rounded-full bg-white/80 dark:bg-black/55 backdrop-blur-md border border-slate-200 dark:border-white/10">
              {PROFILE.portraits.map((src, i) => (
                <button
                  key={src}
                  onClick={() => setPortraitIdx(i)}
                  aria-pressed={portraitIdx === i}
                  aria-label={`${lang === 'vi' ? 'Chọn ảnh chân dung' : 'Select portrait'} ${i + 1}`}
                  className="p-1 cursor-pointer flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded-full"
                  title={`${lang === 'vi' ? 'Ảnh' : 'Photo'} ${i + 1}`}
                >
                  <span
                    className={`block h-2 rounded-full transition-all ${
                      portraitIdx === i
                        ? 'bg-cyan-500 w-4'
                        : 'w-2 bg-slate-400/60 dark:bg-white/30 hover:bg-slate-600 dark:hover:bg-white/60'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Info & Quick Links */}
          <div className="p-4 sm:p-5 pt-2 space-y-3.5">
            <div>
              <div className="text-sm font-display font-bold text-slate-900 dark:text-white">IUH · DHKTPM19ATT</div>
              <div className="text-xs text-slate-800 dark:text-slate-400 flex items-center gap-1 mt-0.5">
                <MapPin className="w-3 h-3 text-sky-800 dark:text-cyan-400" />
                <span>{lang === 'vi' ? 'TP. Hồ Chí Minh, Việt Nam' : 'Ho Chi Minh City, Vietnam'}</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-white/[0.05] dark:hover:bg-white/[0.12] border border-slate-200 dark:border-white/10 text-xs font-semibold text-slate-800 dark:text-white transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl bg-sky-500/15 hover:bg-sky-500/25 border border-sky-500/30 text-xs font-semibold text-sky-900 dark:text-sky-200 transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5" />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label={lang === 'vi' ? 'Gửi email' : 'Send email'}
                className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-white/[0.05] dark:hover:bg-white/[0.12] border border-slate-200 dark:border-white/10 text-sky-800 dark:text-cyan-400 transition-colors"
                title={PROFILE.email}
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>
        </SpotlightCard>

        {/* Bottom Hero Bento Row: 3D Dev Mascot (4 cols) + Applied Tech Stacks (8 cols) */}
        <div className="lg:col-span-4">
          <div className="h-full rounded-2xl sm:rounded-3xl overflow-hidden border border-slate-200/90 dark:border-white/[0.08] bg-white dark:bg-[#080c17] shadow-sm dark:shadow-none">
            <Suspense
              fallback={
                <div className="w-full h-64 sm:h-80 lg:h-full min-h-[256px] flex items-center justify-center text-xs font-mono text-slate-400">
                  Loading 3D...
                </div>
              }
            >
              <Mascot3DStage />
            </Suspense>
          </div>
        </div>

        <SpotlightCard className="lg:col-span-8 p-5 sm:p-7 flex flex-col justify-between">
          <div className="flex items-center justify-between gap-2 mb-4">
            <span className="text-xs font-mono uppercase tracking-widest text-sky-800 dark:text-cyan-400 flex items-center gap-2">
              <Cpu className="w-4 h-4" />
              <span>{lang === 'vi' ? 'Các Tech Stack Đã Từng Áp Dụng' : 'Applied Tech Stacks'}</span>
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5 sm:gap-2">
            {APPLIED_TECH_STACKS.map((tech) => (
              <TechBadge key={tech} name={tech} size="md" />
            ))}
          </div>

          <div className="mt-5 pt-4 border-t border-slate-200 dark:border-white/[0.07] flex items-center justify-end text-xs">
            <a href="#skills" className="text-sky-800 dark:text-cyan-400 hover:underline font-semibold flex items-center gap-1">
              <span>{lang === 'vi' ? 'Chi tiết kỹ năng' : 'Full Skills Matrix'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </SpotlightCard>
      </section>

      {/* 2. TOP 3 FLAGSHIP PROJECTS BENTO GRID */}
      <section id="featured-projects" className="space-y-5 sm:space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-3">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-sky-800 dark:text-cyan-400 mb-1.5">
              <Layers className="w-3.5 h-3.5" />
              <span>01 · PORTFOLIO</span>
            </div>
            <h2 className="text-2xl md:text-4xl font-display font-bold text-slate-900 dark:text-white">
              {lang === 'vi' ? 'Dự án tiêu biểu' : 'Featured Projects'}
            </h2>
          </div>
          <p className="text-xs text-slate-800 dark:text-slate-400">
            {lang === 'vi'
              ? 'Bấm vào từng thẻ để xem Problem → Solution → Architecture & trải nghiệm Live Demo'
              : 'Click any card to inspect Problem → Solution → Architecture & Live Demo'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {ENGINEER_CASE_STUDIES.map((project, idx) => {
            const isHeroProject = idx === 0;
            const colSpan = isHeroProject ? 'md:col-span-12' : 'md:col-span-6';
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className={colSpan}
              >
                <SpotlightCard
                  spotlightColor={`${project.accent}24`}
                  className="h-full p-4 sm:p-6 cursor-pointer group"
                >
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => openProjectModal(project, false)}
                    onKeyDown={(e) => handleCardKeyDown(e, project)}
                    className={`h-full flex flex-col rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 ${isHeroProject ? 'lg:flex-row lg:items-center lg:gap-8' : 'justify-between'}`}
                  >
                    {/* Logo & Preview */}
                    <div
                      className={`relative rounded-2xl overflow-hidden border border-slate-200 dark:border-white/[0.08] flex items-center justify-center p-2.5 shrink-0 ${
                        isHeroProject ? 'lg:w-[22rem] h-44 sm:h-52 lg:h-60 mb-4 lg:mb-0' : 'w-full h-40 sm:h-48 mb-4 sm:mb-5'
                      }`}
                      style={{
                        background: isDark
                          ? `radial-gradient(circle at 50% 45%, ${project.accent}22, #050811 75%)`
                          : `radial-gradient(circle at 50% 45%, ${project.accent}18, #f1f5f9 80%)`,
                      }}
                    >
                      <img
                        src={project.logoImage}
                        alt={`${project.title[lang]} logo`}
                        loading="lazy"
                        className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                      />
                      <span
                        className="absolute top-3 left-3 px-2.5 py-0.5 rounded-lg text-[10px] font-mono font-bold backdrop-blur-md"
                        style={{
                          color: isDark ? project.accent : '#0f172a',
                          backgroundColor: isDark ? 'rgba(3, 5, 10, 0.85)' : 'rgba(255, 255, 255, 0.9)',
                          border: `1px solid ${project.accent}55`,
                        }}
                      >
                        #{project.number}
                      </span>
                    </div>

                    {/* Content */}
                    <div className="flex-1 flex flex-col justify-between h-full">
                      <div>
                        <div className="mb-1.5">
                          <span className="text-[11px] font-mono text-sky-800 dark:text-cyan-300">
                            {project.scaleBadge[lang]}
                          </span>
                        </div>

                        <h3 className="text-lg sm:text-2xl font-display font-bold text-slate-900 dark:text-white group-hover:text-sky-800 dark:group-hover:text-cyan-300 transition-colors">
                          {project.title[lang]}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-300 mt-2 leading-relaxed">
                          {project.tagline[lang]}
                        </p>

                        {/* Architecture Flow Pills */}
                        <div className="flex flex-wrap items-center gap-1.5 mt-4">
                          {project.architectureFlow.map((node, i) => (
                            <div key={node} className="flex items-center gap-1">
                              <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] text-[11px] font-mono text-slate-700 dark:text-slate-300">
                                {node}
                              </span>
                              {i < project.architectureFlow.length - 1 && (
                                <ArrowRight className="w-3 h-3 text-slate-400 dark:text-slate-800" />
                              )}
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Actions Footer */}
                      <div className="mt-5 pt-4 border-t border-slate-200 dark:border-white/[0.07] flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-2">
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-white/[0.05] dark:hover:bg-white/[0.12] border border-slate-200 dark:border-white/10 text-xs font-semibold text-slate-800 dark:text-slate-200 transition-colors"
                          >
                            <Github className="w-3.5 h-3.5" />
                            <span>GitHub</span>
                          </a>
                          {project.liveUrl && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                openProjectModal(project, true);
                              }}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-950 transition-opacity hover:opacity-90 cursor-pointer"
                              style={{ backgroundColor: project.accent }}
                            >
                              <Sparkles className="w-3.5 h-3.5" />
                              <span>Live Demo</span>
                            </button>
                          )}
                        </div>

                        <span className="text-xs font-semibold text-sky-800 dark:text-cyan-400 group-hover:translate-x-0.5 transition-transform inline-flex items-center gap-1">
                          <span>{lang === 'vi' ? 'Chi tiết' : 'Case Study'}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>

        {/* Other Projects / Coursework */}
        <div className="pt-2">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-800 dark:text-slate-400 mb-3">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>{lang === 'vi' ? 'Dự án khác & Đồ án môn học' : 'Other Projects & Coursework'}</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {OTHER_PROJECTS.map((item) => (
              <SpotlightCard key={item.id} spotlightColor={`${item.accent}1f`} className="p-4 sm:p-5 cursor-pointer group">
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => openProjectModal(item, false)}
                  onKeyDown={(e) => handleCardKeyDown(e, item)}
                  className="flex items-start gap-3.5 sm:gap-4 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
                >
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 p-1.5 flex items-center justify-center shrink-0 overflow-hidden">
                    <img
                      src={item.logoImage}
                      alt={`${item.title[lang]} logo`}
                      loading="lazy"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[11px] font-mono text-sky-800 dark:text-cyan-300">{item.scaleBadge[lang]}</span>
                      <a
                        href={item.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-slate-800 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white shrink-0"
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>GitHub</span>
                      </a>
                    </div>
                    <h3 className="text-base font-display font-bold text-slate-900 dark:text-white group-hover:text-sky-800 dark:group-hover:text-cyan-300 transition-colors mt-0.5">
                      {item.title[lang]}
                    </h3>
                    <p className="text-xs text-slate-800 dark:text-slate-300 mt-1.5 leading-relaxed">{item.tagline[lang]}</p>
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {item.techStack.map((t) => (
                        <TechBadge key={t} name={t} size="sm" />
                      ))}
                    </div>
                    <div className="mt-3 pt-2.5 border-t border-slate-200 dark:border-white/[0.06] flex justify-end">
                      <span className="text-xs font-semibold text-sky-800 dark:text-cyan-400 group-hover:translate-x-0.5 transition-transform inline-flex items-center gap-1">
                        <span>{lang === 'vi' ? 'Xem chi tiết' : 'Case Study'}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* 3. SKILLS BENTO WITH HEADING */}
      <section id="skills" className="space-y-5">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-sky-800 dark:text-cyan-400 mb-1.5">
            <Cpu className="w-3.5 h-3.5" />
            <span>02 · CAPABILITIES</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-display font-bold text-slate-900 dark:text-white">
            {lang === 'vi' ? 'Kỹ năng kỹ thuật' : 'Technical Skills'}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {ENGINEER_SKILLS.map((group) => (
            <SpotlightCard key={group.category.en} className="p-5 sm:p-6">
              <h3 className="text-sm font-mono uppercase tracking-wider text-sky-800 dark:text-cyan-300 pb-3 mb-4 border-b border-slate-200 dark:border-white/[0.07]">
                {group.category[lang]}
              </h3>
              <div className="space-y-3.5">
                {group.items.map((item) => (
                  <div key={item.name}>
                    <div className="text-sm font-semibold text-slate-900 dark:text-white">{item.name}</div>
                    <div className="text-xs text-slate-800 dark:text-slate-400 mt-0.5 leading-relaxed">{item.context[lang]}</div>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          ))}
        </div>
      </section>

      {/* 4. EXPERIENCE & EDUCATION (EQUAL ROW) + FULL-WIDTH HORIZONTAL CONTACT FOOTER */}
      <section id="experience" className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        <div className="lg:col-span-7 flex flex-col gap-4">
          {ENGINEER_EXPERIENCES.map((exp) => (
            <SpotlightCard key={exp.org} className="h-full p-5 sm:p-6 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-md bg-cyan-500/10 text-sky-900 dark:text-cyan-300 border border-cyan-500/20 flex items-center gap-1.5">
                  <Briefcase className="w-3 h-3" />
                  {exp.type[lang]}
                </span>
                <span className="text-xs font-mono text-slate-800 dark:text-slate-400">{exp.period[lang]}</span>
              </div>
              <h3 className="text-base sm:text-lg font-display font-bold text-slate-900 dark:text-white">{exp.title[lang]}</h3>
              <div className="text-xs font-semibold text-indigo-800 dark:text-indigo-300">{exp.org}</div>
              <ul className="list-none space-y-1.5 pt-1">
                {exp.bullets[lang].map((b, bIdx) => (
                  <li key={`${exp.org}-b-${bIdx}`} className="text-xs sm:text-sm text-slate-800 dark:text-slate-300 flex items-start gap-2 leading-relaxed">
                    <span className="text-cyan-500 shrink-0">•</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          ))}
        </div>

        <div className="lg:col-span-5">
          <SpotlightCard className="h-full p-5 sm:p-6 space-y-3">
            <div className="flex items-center justify-between text-xs font-mono text-sky-800 dark:text-cyan-300">
              <span className="flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4" />
                {EDUCATION.period}
              </span>
              <span>{EDUCATION.classCode}</span>
            </div>
            <h3 className="text-base sm:text-lg font-display font-bold text-slate-900 dark:text-white">{EDUCATION.school[lang]}</h3>
            <p className="text-sm text-slate-700 dark:text-slate-200">{EDUCATION.major[lang]}</p>
            <ul className="list-none space-y-2 pt-2 border-t border-slate-200 dark:border-white/[0.07]">
              {EDUCATION.highlights[lang].map((h, hIdx) => (
                <li key={`edu-${hIdx}`} className="text-xs sm:text-sm text-slate-800 dark:text-slate-300 flex items-start gap-2 leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </SpotlightCard>
        </div>

        {/* Full-Width Horizontal Contact Footer */}
        <SpotlightCard
          spotlightColor="rgba(34, 211, 238, 0.22)"
          className="lg:col-span-12 p-6 sm:p-8 bg-gradient-to-r from-white via-white to-cyan-50/80 dark:from-[#080c17] dark:via-[#080c17] dark:to-cyan-950/30 relative overflow-hidden"
        >
          <div id="contact" className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="text-xs font-mono uppercase tracking-widest text-sky-800 dark:text-cyan-400">
                {lang === 'vi' ? 'Liên hệ' : 'Contact'}
              </div>
              <h3 className="text-xl sm:text-2xl font-display font-bold text-slate-900 dark:text-white">
                {lang === 'vi' ? 'Kết nối phỏng vấn & thực tập' : 'Let’s connect for opportunities'}
              </h3>
              <div className="flex items-center gap-1.5 text-xs text-slate-800 dark:text-slate-300 font-mono">
                <MapPin className="w-3.5 h-3.5 text-sky-800 dark:text-cyan-400" />
                <span>{lang === 'vi' ? 'TP. Hồ Chí Minh, Việt Nam' : 'Ho Chi Minh City, Vietnam'}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-950 font-semibold text-xs sm:text-sm hover:opacity-90 transition-opacity"
              >
                <Mail className="w-4 h-4" />
                <span>{PROFILE.email}</span>
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-sky-500/15 hover:bg-sky-500/25 border border-sky-500/30 text-sky-900 dark:text-sky-200 font-semibold text-xs sm:text-sm transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-white/[0.06] dark:hover:bg-white/[0.12] border border-slate-200 dark:border-white/10 text-slate-800 dark:text-white font-semibold text-xs sm:text-sm transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </SpotlightCard>
      </section>

      {/* CASE STUDY + LIVE IFRAME MODAL */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-lg flex items-center justify-center p-2.5 sm:p-4"
          >
            <motion.div
              ref={modalRef}
              role="dialog"
              aria-modal="true"
              aria-label={selectedProject.title[lang]}
              initial={{ scale: 0.94, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-2xl sm:rounded-3xl bg-white dark:bg-[#090d18] border border-slate-200 dark:border-white/15 p-4 sm:p-8 shadow-2xl relative"
            >
              <button
                ref={closeButtonRef}
                onClick={() => setSelectedProject(null)}
                aria-label={lang === 'vi' ? 'Đóng cửa sổ chi tiết' : 'Close project modal'}
                className="absolute top-4 right-4 z-20 p-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-white/10 dark:hover:bg-white/20 text-slate-700 dark:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3 sm:gap-4 mb-5 pr-10">
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 p-1.5 flex items-center justify-center shrink-0">
                  <img
                    src={selectedProject.logoImage}
                    alt={selectedProject.title[lang]}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <div className="text-[11px] sm:text-xs font-mono text-sky-800 dark:text-cyan-400">
                    #{selectedProject.number} · {selectedProject.role[lang]} · {selectedProject.teamContext[lang]} · {selectedProject.year[lang]}
                  </div>
                  <h3 className="text-lg sm:text-2xl font-display font-bold text-slate-900 dark:text-white">
                    {selectedProject.title[lang]}
                  </h3>
                </div>
              </div>

              {/* Browser Window: Logo or Live Iframe */}
              <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#050811] mb-6">
                <div className="h-9 bg-slate-100 dark:bg-white/[0.03] border-b border-slate-200 dark:border-white/[0.07] px-3 flex items-center justify-between gap-2">
                  <span className="text-[11px] font-mono text-slate-800 dark:text-slate-400 truncate">
                    {selectedProject.liveUrl ?? selectedProject.githubUrl}
                  </span>
                  {selectedProject.liveUrl && (
                    <button
                      onClick={() => setShowModalIframe((v) => !v)}
                      className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-cyan-500/15 hover:bg-cyan-500/25 text-[11px] font-mono text-sky-900 dark:text-cyan-300 cursor-pointer shrink-0"
                    >
                      {showModalIframe ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      <span>
                        {showModalIframe
                          ? lang === 'vi'
                            ? 'Xem Logo'
                            : 'Show Logo'
                          : lang === 'vi'
                          ? 'Chạy Live'
                          : 'Run Live Embed'}
                      </span>
                    </button>
                  )}
                </div>

                <div className="relative aspect-[16/9] w-full">
                  {showModalIframe && selectedProject.liveUrl ? (
                    <iframe
                      src={selectedProject.liveUrl}
                      title={selectedProject.title[lang]}
                      loading="lazy"
                      className="w-full h-full border-0 bg-white"
                    />
                  ) : (
                    <div
                      className="w-full h-full flex items-center justify-center p-4"
                      style={{
                        background: isDark
                          ? `radial-gradient(circle at center, ${selectedProject.accent}22, #050811 72%)`
                          : `radial-gradient(circle at center, ${selectedProject.accent}18, #f8fafc 75%)`,
                      }}
                    >
                      <img
                        src={selectedProject.logoImage}
                        alt={selectedProject.title[lang]}
                        className="w-full h-full object-contain"
                      />
                    </div>
                  )}
                </div>

                {showModalIframe && selectedProject.liveUrl && (
                  <div className="px-3 py-1.5 bg-slate-100 dark:bg-white/[0.03] border-t border-slate-200 dark:border-white/[0.07] text-[11px] text-slate-800 dark:text-slate-400 text-center">
                    {lang === 'vi'
                      ? 'Nếu khung nhúng bị chặn hiển thị, bấm nút "Mở Demo" bên dưới.'
                      : 'If the embed is blocked by the site, click "Open Live Demo" below.'}
                  </div>
                )}
              </div>

              {/* Problem / Solution / Impact */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.07]">
                  <div className="text-xs font-mono uppercase text-amber-800 dark:text-amber-300 mb-1.5">
                    {lang === 'vi' ? 'Bài toán (Problem)' : 'Problem'}
                  </div>
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{selectedProject.problem[lang]}</p>
                </div>
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.07]">
                  <div className="text-xs font-mono uppercase text-sky-800 dark:text-cyan-300 mb-1.5">
                    {lang === 'vi' ? 'Giải pháp & Kiến trúc' : 'Solution & Architecture'}
                  </div>
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{selectedProject.solution[lang]}</p>
                </div>
              </div>

              <ul className="list-none space-y-2 mb-5">
                {selectedProject.impact[lang].map((item, impIdx) => (
                  <li key={`${selectedProject.id}-imp-${impIdx}`} className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 mb-6">
                {selectedProject.techStack.map((tech) => (
                  <TechBadge key={tech} name={tech} size="sm" />
                ))}
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-950 font-semibold text-sm hover:opacity-90 transition-opacity"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub Repository</span>
                </a>
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold text-sm hover:opacity-90 transition-opacity"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>{lang === 'vi' ? 'Mở Demo' : 'Open Live Demo'}</span>
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
