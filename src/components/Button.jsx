import { motion } from 'framer-motion';

const variants = {
  primary:
    'bg-teal-400 text-slate-950 hover:bg-teal-300 shadow-[0_0_24px_rgba(45,212,191,0.28)] border border-teal-200/40',
  secondary:
    'bg-white/[0.04] text-slate-100 hover:bg-white/[0.08] border border-white/[0.1] hover:border-teal-400/35',
  ghost:
    'bg-transparent text-slate-300 hover:text-white hover:bg-white/[0.05] border border-transparent',
};

const sizes = {
  sm: 'px-3.5 py-2 text-xs',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-6 py-3 text-sm sm:text-base',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  download,
  target,
  rel,
  className = '',
  icon: Icon,
  iconPosition = 'right',
  ...props
}) {
  const baseClasses = `inline-flex items-center justify-center gap-2 rounded-lg font-semibold tracking-tight transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#061018] disabled:opacity-50 disabled:pointer-events-none cursor-pointer ${variants[variant]} ${sizes[size]} ${className}`;

  const content = (
    <>
      {Icon && iconPosition === 'left' && <Icon className="h-4 w-4 shrink-0" />}
      <span>{children}</span>
      {Icon && iconPosition === 'right' && <Icon className="h-4 w-4 shrink-0" />}
    </>
  );

  if (href) {
    return (
      <motion.a
        href={href}
        download={download}
        target={target}
        rel={rel}
        whileHover={{ y: -1 }}
        whileTap={{ scale: 0.98 }}
        className={baseClasses}
        {...props}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.98 }}
      className={baseClasses}
      {...props}
    >
      {content}
    </motion.button>
  );
}
