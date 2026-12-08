import { motion } from 'framer-motion';
import { Briefcase, Calendar, GraduationCap, MapPin } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import { education, experiences } from '../data/experience';

function TimelineItem({ item, index }) {
  const isEducation = item.type === 'education';
  const Icon = isEducation ? GraduationCap : Briefcase;

  return (
    <motion.div
      initial={{ opacity: 0, x: -16 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="relative pl-8 sm:pl-10 pb-10 last:pb-0"
    >
      {/* Vertical line */}
      <span
        aria-hidden="true"
        className="absolute left-[11px] top-2 bottom-0 w-px bg-white/[0.08]"
      />
      {/* Node icon */}
      <span
        aria-hidden="true"
        className={`absolute left-0 top-1 flex h-6 w-6 items-center justify-center rounded-full border ${
          isEducation
            ? 'bg-teal-400/15 border-teal-400/40 text-teal-300'
            : 'bg-amber-400/15 border-amber-400/35 text-amber-300'
        }`}
      >
        <Icon className="h-3.5 w-3.5" />
      </span>

      <div className="rounded-2xl bg-[#0B1822] border border-white/[0.08] hover:border-teal-400/25 p-6 transition-colors">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <span
            className={`font-mono text-[11px] uppercase tracking-wider px-2.5 py-0.5 rounded-md border ${
              isEducation
                ? 'bg-teal-400/10 border-teal-400/20 text-teal-200'
                : 'bg-amber-400/10 border-amber-400/20 text-amber-200'
            }`}
          >
            {isEducation ? 'Education' : 'Experience'}
          </span>

          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400 font-mono">
            <span className="inline-flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5 text-slate-500" />
              {item.period}
            </span>
            {item.location && (
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-slate-500" />
                {item.location}
              </span>
            )}
          </div>
        </div>

        <h3 className="text-lg font-semibold text-white tracking-tight">
          {item.title}
        </h3>
        <p className="text-sm font-medium text-teal-200/90 mt-0.5">
          {item.organization}
        </p>

        <p className="mt-3 text-sm text-slate-400 leading-relaxed">
          {item.description}
        </p>

        {item.highlights && item.highlights.length > 0 && (
          <ul className="mt-4 space-y-1.5 border-t border-white/[0.06] pt-3.5">
            {item.highlights.map((point) => (
              <li key={point} className="flex items-start gap-2 text-xs sm:text-sm text-slate-300">
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-teal-400/80 shrink-0" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </motion.div>
  );
}

export default function Experience() {
  const timelineItems = [...education, ...experiences];

  return (
    <section id="experience" className="py-20 sm:py-28 border-t border-teal-400/10 bg-[#08141C]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="04. Experience & Education"
          title="Academic Foundation & Engineering Journey"
          subtitle="Structured academic training in software engineering paired with hands-on full-stack development."
        />

        <div className="max-w-3xl">
          {timelineItems.map((item, idx) => (
            <TimelineItem key={item.id} item={item} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
