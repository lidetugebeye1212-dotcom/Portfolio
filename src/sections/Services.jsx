import { motion } from 'framer-motion';
import { DatabaseZap, Layers, MonitorSmartphone, ServerCog } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import { services } from '../data/services';

const SERVICE_ICONS = {
  MonitorSmartphone,
  ServerCog,
  Layers,
  DatabaseZap,
};

export default function Services() {
  return (
    <section id="services" className="py-20 sm:py-28 border-t border-teal-400/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="05. What I Do"
          title="Engineering Capabilities"
          subtitle="Core areas where I design, architect, and ship reliable software."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((service, index) => {
            const Icon = SERVICE_ICONS[service.icon] || Layers;
            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
                className="group flex flex-col justify-between rounded-2xl bg-[#0B1822] border border-white/[0.08] hover:border-teal-400/35 p-6 transition-all duration-300 card-glow"
              >
                <div>
                  <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-teal-400/10 border border-teal-400/25 text-teal-300 group-hover:scale-105 transition-transform">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-semibold text-white tracking-tight">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-400 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/[0.06] flex flex-wrap gap-1.5">
                  {service.capabilities.map((cap) => (
                    <span
                      key={cap}
                      className="font-mono text-[11px] text-slate-400 bg-white/[0.03] border border-white/[0.07] rounded-md px-2 py-0.5"
                    >
                      {cap}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
