import { motion } from 'framer-motion';
import { Code2, Cpu, GitBranch, ShieldCheck } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import { personalInfo } from '../data/personalInfo';

const PRINCIPLES = [
  {
    icon: Code2,
    title: 'Clean, Maintainable Code',
    desc: 'Modular components, clear abstractions, and readable logic built for long-term iteration.',
  },
  {
    icon: Cpu,
    title: 'End-to-End Architecture',
    desc: 'Thoughtful alignment between relational schemas, API contracts, and responsive interfaces.',
  },
  {
    icon: GitBranch,
    title: 'Disciplined Workflow',
    desc: 'Version-controlled development with Git, containerized services in Docker, and structured testing.',
  },
  {
    icon: ShieldCheck,
    title: 'Reliability First',
    desc: 'Predictable error handling, input validation, and performance-conscious state management.',
  },
];

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-28 border-t border-teal-400/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="01. About Me"
          title={personalInfo.about.headline}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Introduction & Career Goals */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-5"
          >
            {personalInfo.about.paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-base sm:text-[17px] text-slate-300 leading-relaxed"
              >
                {paragraph}
              </p>
            ))}

            {/* Quick Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-4">
              {personalInfo.about.highlights.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl bg-[#0B1822] border border-teal-400/12 p-4"
                >
                  <span className="block font-mono text-[11px] uppercase tracking-wider text-slate-500">
                    {item.label}
                  </span>
                  <span className="mt-1 block text-sm font-semibold text-white">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Developer Architectural Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 rounded-2xl bg-[#0B1822] border border-teal-400/15 p-6 space-y-5 card-glow"
          >
            <div className="flex items-center justify-between pb-4 border-b border-white/[0.07]">
              <div>
                <p className="font-mono text-xs text-teal-300">ENGINEERING_ETHOS</p>
                <h3 className="text-base font-semibold text-white mt-0.5">
                  How I Build Software
                </h3>
              </div>
              <span className="rounded-md bg-teal-400/10 border border-teal-400/25 px-2.5 py-1 font-mono text-[11px] text-teal-200">
                B.Sc. SE
              </span>
            </div>

            <div className="space-y-4">
              {PRINCIPLES.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex items-start gap-3.5">
                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-teal-400/10 border border-teal-400/20 text-teal-300">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-white">{item.title}</h4>
                      <p className="text-xs text-slate-400 leading-relaxed mt-0.5">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
