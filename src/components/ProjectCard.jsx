import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Code2, Github, Layers, Lock } from 'lucide-react';

export default function ProjectCard({ project, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col rounded-2xl bg-[#0B1822] border border-white/[0.08] hover:border-teal-400/30 overflow-hidden transition-all duration-300 card-glow"
    >
      {/* Project Visual Preview */}
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#07141C] border-b border-white/[0.06]">
        {project.image ? (
          <>
            <img
              src={project.image}
              alt={`${project.title} preview`}
              loading="lazy"
              className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B1822] via-transparent to-transparent opacity-60" />
          </>
        ) : (
          <div className="relative h-full w-full bg-grid-pattern flex flex-col items-center justify-center p-6 text-center">
            <div className="absolute inset-0 bg-gradient-to-br from-teal-400/[0.08] via-transparent to-sky-500/[0.07]" />
            <div className="relative z-10 flex flex-col items-center gap-2.5">
              <div className="h-11 w-11 rounded-xl bg-white/[0.04] border border-white/[0.1] flex items-center justify-center text-teal-300">
                <Layers className="h-5 w-5" />
              </div>
              <span className="font-mono text-xs text-slate-400">
                {project.category}
              </span>
              <span className="text-[11px] text-slate-500 max-w-xs">
                Add a screenshot in <code className="text-slate-300">src/data/projects.js</code>
              </span>
            </div>
          </div>
        )}

        {/* Top Category Badge */}
        <div className="absolute top-3.5 left-3.5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#061018]/85 backdrop-blur-md border border-teal-400/20 px-3 py-1 font-mono text-[11px] text-slate-200">
            <span className="h-1.5 w-1.5 rounded-full bg-teal-400" />
            {project.category}
          </span>
        </div>
      </div>

      {/* Card Content */}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-semibold text-white tracking-tight group-hover:text-teal-200 transition-colors">
          {project.title}
        </h3>

        <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
          {project.description}
        </p>

        {/* Problem Solved */}
        <div className="mt-4 rounded-xl bg-white/[0.025] border border-white/[0.06] p-3.5">
          <span className="block font-mono text-[11px] uppercase tracking-wider text-teal-300 mb-1">
            Problem Solved
          </span>
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
            {project.problemSolved}
          </p>
        </div>

        {/* Key Features */}
        {project.features && project.features.length > 0 && (
          <ul className="mt-4 space-y-1.5">
            {project.features.map((feat) => (
              <li
                key={feat}
                className="flex items-start gap-2 text-xs sm:text-sm text-slate-300"
              >
                <CheckCircle2 className="h-4 w-4 text-emerald-400/80 shrink-0 mt-0.5" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        )}

        {/* Tech Stack */}
        <div className="mt-5 pt-4 border-t border-white/[0.06] flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-md bg-teal-400/[0.08] border border-teal-400/20 px-2.5 py-1 font-mono text-[11px] text-teal-200"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Action Links */}
        <div className="mt-5 pt-4 border-t border-white/[0.06] flex flex-wrap items-center gap-3">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors"
            >
              <Github className="h-3.5 w-3.5" />
              <span>Source Code</span>
            </a>
          ) : (
            <span
              title="Set githubUrl in src/data/projects.js"
              className="inline-flex items-center gap-1.5 rounded-lg bg-white/[0.02] border border-white/[0.06] px-3.5 py-2 text-xs font-medium text-slate-500"
            >
              <Lock className="h-3.5 w-3.5" />
              <span>Repo Configurable</span>
            </span>
          )}

          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-teal-400/15 hover:bg-teal-400/25 border border-teal-400/30 px-3.5 py-2 text-xs font-medium text-teal-200 transition-colors"
            >
              <span>Live Demo</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          ) : (
            <span
              title="Set liveUrl in src/data/projects.js"
              className="inline-flex items-center gap-1.5 rounded-lg bg-white/[0.02] border border-white/[0.06] px-3.5 py-2 text-xs font-medium text-slate-500"
            >
              <Code2 className="h-3.5 w-3.5" />
              <span>Demo Configurable</span>
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}
