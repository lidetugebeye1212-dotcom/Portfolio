import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, Menu, Terminal, X } from 'lucide-react';
import { personalInfo } from '../data/personalInfo';
import { useActiveSection } from '../hooks/useActiveSection';

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ onDownloadCV }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeSection = useActiveSection(NAV_LINKS.map((l) => l.id));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    const wasMobileOpen = mobileOpen;
    setMobileOpen(false);
    const scrollToTarget = () => {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        window.history.replaceState(null, '', `#${id}`);
      }
    };
    if (wasMobileOpen) {
      setTimeout(scrollToTarget, 240);
    } else {
      scrollToTarget();
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#061018]/82 backdrop-blur-xl border-b border-teal-400/10 py-3'
          : 'bg-transparent border-b border-transparent py-4'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between"
      >
        {/* Left: Brand Logo */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, 'home')}
          className="group inline-flex items-center gap-2.5 text-white font-semibold tracking-tight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 rounded-md px-1 py-0.5"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-400/10 border border-teal-400/30 text-teal-300 group-hover:border-teal-300/60 group-hover:bg-teal-400/15 transition-colors">
            <Terminal className="h-4 w-4" />
          </span>
          <span className="font-mono text-sm sm:text-base tracking-tight">
            {personalInfo.brandName}
          </span>
        </a>

        {/* Right: Desktop Navigation */}
        <div className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleNavClick(e, link.id)}
                className={`relative px-3 py-1.5 text-sm font-medium transition-colors rounded-md ${
                  isActive ? 'text-white' : 'text-slate-400 hover:text-slate-100'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="navActivePill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-md bg-teal-400/[0.1] border border-teal-400/20"
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            );
          })}

          <div className="ml-3 pl-3 border-l border-white/[0.08]">
            <button
              type="button"
              onClick={onDownloadCV}
              className="inline-flex items-center gap-1.5 rounded-lg bg-teal-400 text-slate-950 hover:bg-teal-300 px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download CV</span>
            </button>
          </div>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden inline-flex items-center justify-center rounded-lg p-2 text-slate-300 hover:text-white hover:bg-white/[0.06] border border-white/[0.08] transition-colors"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: 'easeInOut' }}
            className="md:hidden overflow-hidden bg-[#061018]/95 backdrop-blur-xl border-b border-teal-400/10"
          >
            <div className="px-4 py-4 space-y-1">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={(e) => handleNavClick(e, link.id)}
                    className={`block rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-teal-400/12 text-teal-200 border border-teal-400/25'
                        : 'text-slate-300 hover:bg-white/[0.05] hover:text-white'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onDownloadCV();
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-teal-400 hover:bg-teal-300 px-4 py-2.5 text-sm font-semibold text-slate-950 transition-colors"
                >
                  <Download className="h-4 w-4" />
                  <span>Download CV</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
