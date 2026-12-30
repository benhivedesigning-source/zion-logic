import React from 'react';
import { motion } from 'framer-motion';
import { Compass, Palette, Code, Rocket } from 'lucide-react';

export const Process: React.FC = () => {
  const steps = [
    {
      number: '01',
      title: 'Discovery & Architecture',
      description: 'Technical scoping, system design architecture, threat modeling, and comprehensive roadmap planning.',
      icon: Compass,
    },
    {
      number: '02',
      title: 'UI/UX & Prototyping',
      description: 'Futuristic design systems, interactive high-fidelity prototypes, and user experience validation.',
      icon: Palette,
    },
    {
      number: '03',
      title: 'Agile Engineering & QA',
      description: 'Rapid two-week engineering sprints, automated CI/CD pipelines, and rigorous security testing.',
      icon: Code,
    },
    {
      number: '04',
      title: 'Deployment & 24/7 Scale',
      description: 'Zero-downtime production launch, multi-region cloud monitoring, and ongoing performance optimization.',
      icon: Rocket,
    },
  ];

  return (
    <section id="process" className="py-24 relative overflow-hidden bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-[#0B69FF] text-xs font-mono uppercase tracking-widest font-bold">
            Engineering Lifecycle
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Our 4-Step <span className="text-gradient-technoit">Delivery Pipeline.</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-600">
            A battle-tested methodology designed for speed, security, and absolute alignment with your business goals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="technoit-card rounded-3xl p-8 relative flex flex-col justify-between group"
              >
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <span className="text-3xl font-extrabold font-mono text-[#0B69FF]">
                      {step.number}
                    </span>
                    <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-[#0B69FF] group-hover:bg-[#0B69FF] group-hover:text-white transition-all shadow-sm">
                      <Icon className="w-6 h-6" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-slate-900 group-hover:text-[#0B69FF] transition-colors">
                      {step.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed font-normal">
                      {step.description}
                    </p>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-slate-100 flex items-center gap-2 text-xs font-mono text-slate-500 font-bold">
                  <span className="w-2 h-2 rounded-full bg-[#0B69FF]" />
                  <span>Phase {index + 1} Execution</span>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
