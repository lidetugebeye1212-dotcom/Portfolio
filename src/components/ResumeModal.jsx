import { AnimatePresence, motion } from 'framer-motion';
import { FileText, Printer, X } from 'lucide-react';
import Button from './Button';
import { education, experiences } from '../data/experience';
import { personalInfo } from '../data/personalInfo';
import { projects } from '../data/projects';
import { skillCategories } from '../data/skills';

export default function ResumeModal({ isOpen, onClose }) {
  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 print:static print:bg-white print:p-0"
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Resume / Curriculum Vitae"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-2xl bg-[#0B1822] border border-white/[0.12] text-slate-200 shadow-2xl print:max-h-none print:border-0 print:bg-white print:text-slate-900 print:shadow-none"
          >
            {/* Modal Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-white/[0.08] bg-[#0B1822]/95 backdrop-blur-md px-6 py-4 print:hidden">
              <div className="flex items-center gap-2.5">
                <FileText className="h-4 w-4 text-teal-300" />
                <span className="font-mono text-xs sm:text-sm font-medium text-white">
                  Resume / Curriculum Vitae
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Button variant="primary" size="sm" icon={Printer} iconPosition="left" onClick={handlePrint}>
                  Save as PDF / Print
                </Button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="rounded-lg p-1.5 text-slate-400 hover:text-white hover:bg-white/[0.08] transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Printable Resume Content */}
            <div className="p-6 sm:p-8 space-y-6 text-sm">
              <div className="border-b border-white/[0.08] print:border-slate-200 pb-4">
                <h2 className="text-2xl font-bold text-white print:text-slate-900">
                  {personalInfo.fullName}
                </h2>
                <p className="text-teal-300 print:text-teal-700 font-medium mt-0.5">
                  {personalInfo.title}
                </p>
                <p className="text-xs text-slate-400 print:text-slate-600 mt-2 font-mono">
                  {personalInfo.email} · {personalInfo.location}
                </p>
              </div>

              <div>
                <h3 className="font-mono text-xs uppercase tracking-wider text-teal-300 print:text-teal-700 mb-2">
                  Summary
                </h3>
                <p className="text-slate-300 print:text-slate-700 leading-relaxed">
                  {personalInfo.heroDescription}
                </p>
              </div>

              <div>
                <h3 className="font-mono text-xs uppercase tracking-wider text-teal-300 print:text-teal-700 mb-2.5">
                  Technical Skills
                </h3>
                <div className="space-y-1.5">
                  {skillCategories.map((cat) => (
                    <p key={cat.id} className="text-xs sm:text-sm text-slate-300 print:text-slate-700">
                      <span className="font-semibold text-white print:text-slate-900">
                        {cat.title}:{' '}
                      </span>
                      {cat.skills.map((s) => s.name).join(', ')}
                    </p>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-mono text-xs uppercase tracking-wider text-teal-300 print:text-teal-700 mb-2.5">
                  Key Projects
                </h3>
                <div className="space-y-3">
                  {projects.slice(0, 2).map((proj) => (
                    <div key={proj.id}>
                      <p className="font-semibold text-white print:text-slate-900">
                        {proj.title}
                      </p>
                      <p className="text-xs text-slate-400 print:text-slate-600 mt-0.5">
                        {proj.description}
                      </p>
                      <p className="font-mono text-[11px] text-teal-200 print:text-teal-700 mt-1">
                        Stack: {proj.technologies.join(' · ')}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-mono text-xs uppercase tracking-wider text-teal-300 print:text-teal-700 mb-2.5">
                  Education & Experience
                </h3>
                <div className="space-y-3">
                  {[...education, ...experiences].map((item) => (
                    <div key={item.id}>
                      <div className="flex flex-wrap justify-between gap-1">
                        <p className="font-semibold text-white print:text-slate-900">
                          {item.title}
                        </p>
                        <span className="font-mono text-xs text-slate-400 print:text-slate-600">
                          {item.period}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 print:text-slate-600">
                        {item.organization}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
