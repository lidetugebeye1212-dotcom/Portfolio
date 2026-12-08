import { motion } from 'framer-motion';
import { Code2, Database, Layout, Server, Wrench } from 'lucide-react';

const ICON_MAP = {
  Code2,
  Layout,
  Server,
  Database,
  Wrench,
};

export default function SkillCard({ category, index }) {
  const IconComponent = ICON_MAP[category.icon] || Code2;

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="group relative rounded-2xl bg-[#0B1822] border border-white/[0.08] hover:border-teal-400/30 p-6 transition-colors duration-300 card-glow"
    >
      <div className="flex items-start gap-3.5 mb-5">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-400/10 border border-teal-400/25 text-teal-300 group-hover:bg-teal-400/18 group-hover:border-teal-300/45 transition-colors">
          <IconComponent className="h-5 w-5" />
        </div>
        <div>
          <h3 className="text-base font-semibold text-white tracking-tight">
            {category.title}
          </h3>
          <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">
            {category.subtitle}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {category.skills.map((skill) => (
          <div
            key={skill.name}
            className="inline-flex items-center gap-2 rounded-lg bg-white/[0.03] hover:bg-teal-400/[0.08] border border-white/[0.07] hover:border-teal-400/35 px-3 py-1.5 transition-all duration-200"
          >
            <span className="text-xs sm:text-sm font-medium text-slate-200">
              {skill.name}
            </span>
            {skill.tag && (
              <span className="font-mono text-[10px] text-slate-500 border-l border-white/[0.08] pl-2">
                {skill.tag}
              </span>
            )}
          </div>
        ))}
      </div>
    </motion.article>
  );
}
