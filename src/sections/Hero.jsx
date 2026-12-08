import { motion } from 'framer-motion';
import { ArrowDownRight, Download, Github, Linkedin, Mail, Sparkles } from 'lucide-react';
import Button from '../components/Button';
import { personalInfo } from '../data/personalInfo';
import { useTypewriter } from '../hooks/useTypewriter';

export default function Hero({ onDownloadCV }) {
  const typedRole = useTypewriter(personalInfo.roles);

  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 sm:pt-28 sm:pb-24 overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0 bg-mesh" />
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-70" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 right-[8%] h-64 w-64 rounded-full border border-teal-400/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-36 right-[12%] h-40 w-40 rounded-full border border-sky-400/10"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            {personalInfo.availability.available && (
              <div className="inline-flex items-center gap-2.5 rounded-full bg-teal-400/[0.08] border border-teal-400/20 px-3.5 py-1.5 text-xs text-teal-100">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-400" />
                </span>
                <span>{personalInfo.availability.label}</span>
              </div>
            )}

            <div className="space-y-2.5">
              <p className="font-mono text-xs sm:text-sm tracking-[0.18em] uppercase text-teal-300">
                {personalInfo.greeting}
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] text-gradient">
                {personalInfo.fullName}
              </h1>
              <p className="text-lg sm:text-xl font-medium text-slate-300">
                {personalInfo.title}
              </p>
            </div>

            <div className="inline-flex items-center gap-2 font-mono text-sm sm:text-base text-slate-300 bg-[#0B1822] border border-teal-400/15 rounded-lg px-3.5 py-2">
              <span className="text-teal-300">$</span>
              <span>role:</span>
              <span className="text-white font-medium">{typedRole}</span>
              <span
                aria-hidden="true"
                className="inline-block w-[2px] h-4 bg-teal-300 animate-pulse"
              />
            </div>

            <p className="max-w-xl text-base sm:text-lg text-slate-400 leading-relaxed">
              {personalInfo.heroDescription}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Button
                variant="primary"
                size="lg"
                icon={ArrowDownRight}
                onClick={scrollToProjects}
              >
                Explore My Work
              </Button>
              <Button
                variant="secondary"
                size="lg"
                icon={Download}
                iconPosition="left"
                onClick={onDownloadCV}
              >
                Download Resume
              </Button>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <span className="font-mono text-xs text-slate-500 mr-1">Connect:</span>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub Profile"
                className="inline-flex items-center justify-center h-9 w-9 rounded-lg bg-white/[0.03] hover:bg-teal-400/10 border border-white/[0.08] hover:border-teal-400/35 text-slate-400 hover:text-teal-200 transition-all"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn Profile"
                className="inline-flex items-center justify-center h-9 w-9 rounded-lg bg-white/[0.03] hover:bg-teal-400/10 border border-white/[0.08] hover:border-teal-400/35 text-slate-400 hover:text-teal-200 transition-all"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                aria-label="Send Email"
                className="inline-flex items-center justify-center h-9 w-9 rounded-lg bg-white/[0.03] hover:bg-teal-400/10 border border-white/[0.08] hover:border-teal-400/35 text-slate-400 hover:text-teal-200 transition-all"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-[28px] bg-gradient-to-br from-teal-400/20 via-sky-500/10 to-amber-400/10 blur-2xl"
              />
              <div className="relative rounded-2xl bg-[#0B1822]/90 border border-teal-400/20 shadow-[0_24px_70px_rgba(0,0,0,0.5)] overflow-hidden">
                <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.07] bg-white/[0.025]">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-300/70" />
                    <span className="h-2.5 w-2.5 rounded-full bg-teal-400/80" />
                  </div>
                  <span className="font-mono text-[11px] text-slate-400">
                    engineer.config.ts
                  </span>
                  <Sparkles className="h-3.5 w-3.5 text-teal-300/90" />
                </div>

                <div className="p-5 sm:p-6 font-mono text-xs sm:text-[13px] leading-relaxed overflow-x-auto">
                  <pre className="text-slate-300">
                    <code>
                      <span className="text-sky-300">export const</span>{' '}
                      <span className="text-teal-200">developer</span>{' '}
                      <span className="text-slate-500">=</span> {'{\n'}
                      {'  '}
                      <span className="text-slate-400">discipline:</span>{' '}
                      <span className="text-emerald-300">"Software Engineering"</span>,{'\n'}
                      {'  '}
                      <span className="text-slate-400">focus:</span>{' '}
                      <span className="text-emerald-300">"Full-Stack Systems"</span>,{'\n'}
                      {'  '}
                      <span className="text-slate-400">frontend:</span> [
                      <span className="text-amber-200">"React"</span>,{' '}
                      <span className="text-amber-200">"Tailwind"</span>],{'\n'}
                      {'  '}
                      <span className="text-slate-400">backend:</span> [
                      <span className="text-amber-200">"Django"</span>,{' '}
                      <span className="text-amber-200">"FastAPI"</span>,{' '}
                      <span className="text-amber-200">"Node.js"</span>],{'\n'}
                      {'  '}
                      <span className="text-slate-400">data:</span> [
                      <span className="text-amber-200">"PostgreSQL"</span>,{' '}
                      <span className="text-amber-200">"Redis"</span>],{'\n'}
                      {'  '}
                      <span className="text-slate-400">principles:</span> {'{\n'}
                      {'    '}
                      <span className="text-slate-400">cleanCode:</span>{' '}
                      <span className="text-teal-300">true</span>,{'\n'}
                      {'    '}
                      <span className="text-slate-400">scalableAPIs:</span>{' '}
                      <span className="text-teal-300">true</span>,{'\n'}
                      {'    '}
                      <span className="text-slate-400">accessibleUI:</span>{' '}
                      <span className="text-teal-300">true</span>,{'\n'}
                      {'  }'},{'\n'}
                      {'}'};
                    </code>
                  </pre>
                </div>

                <div className="px-4 py-2.5 border-t border-white/[0.06] bg-white/[0.02] flex items-center justify-between font-mono text-[11px] text-slate-500">
                  <span>UTF-8 · TypeScript</span>
                  <span className="text-teal-300">● Ready to build</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
