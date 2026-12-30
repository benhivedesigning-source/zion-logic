import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

interface Project {
  id: number;
  title: string;
  category: string;
  categoryKey: 'web' | 'mobile' | 'ai';
  metric: string;
  metricLabel: string;
  description: string;
  tags: string[];
}

interface ProjectsProps {
  onSelectProject: (project: Project) => void;
}

export const Projects: React.FC<ProjectsProps> = ({ onSelectProject }) => {
  const [filter, setFilter] = useState<'all' | 'web' | 'mobile' | 'ai'>('all');

  const projects: Project[] = [
    {
      id: 1,
      title: 'Global FinTech Core Cloud Migration',
      category: 'Web & Cloud',
      categoryKey: 'web',
      metric: '+300%',
      metricLabel: 'Transaction Throughput',
      description: 'Migrated legacy monolithic banking core to a zero-downtime multi-region Kubernetes AWS architecture.',
      tags: ['AWS', 'Kubernetes', 'Next.js', 'PostgreSQL'],
    },
    {
      id: 2,
      title: 'Autonomous AI Logistics & Route Dispatch',
      category: 'AI & Automation',
      categoryKey: 'ai',
      metric: '-42%',
      metricLabel: 'Fleet Fuel & Time Costs',
      description: 'Engineered real-time predictive LLM dispatch engine optimizing delivery routes across 15,000 active vehicles.',
      tags: ['Python', 'OpenAI LLMs', 'FastAPI', 'Redis'],
    },
    {
      id: 3,
      title: 'Next-Gen On-Demand Mobility SuperApp',
      category: 'Mobile Apps',
      categoryKey: 'mobile',
      metric: '4.9 ★',
      metricLabel: 'App Store Rating (2M+ Users)',
      description: 'Cross-platform native mobility superapp featuring lightning-fast WebSocket dispatch and secure biometric payments.',
      tags: ['Flutter', 'Node.js', 'GraphQL', 'WebSockets'],
    },
    {
      id: 4,
      title: 'Enterprise SaaS Real-Time Analytics Dashboard',
      category: 'Web & Cloud',
      categoryKey: 'web',
      metric: '12ms',
      metricLabel: 'P99 Query Latency',
      description: 'High-frequency telemetry data visualization dashboard handling millions of live IoT telemetry streams.',
      tags: ['React', 'TypeScript', 'Tailwind', 'ClickHouse'],
    },
    {
      id: 5,
      title: 'Generative AI Document Legal Parser',
      category: 'AI & Automation',
      categoryKey: 'ai',
      metric: '99.4%',
      metricLabel: 'Extraction Accuracy',
      description: 'Automated contract auditing agent powered by custom-fine-tuned transformers reducing legal review time by 85%.',
      tags: ['Python', 'PyTorch', 'Vector DB', 'Docker'],
    },
    {
      id: 6,
      title: 'Global Healthcare Telehealth Platform',
      category: 'Mobile Apps',
      categoryKey: 'mobile',
      metric: '500k+',
      metricLabel: 'Secure Consultations',
      description: 'HIPAA-compliant video telemedicine app featuring real-time AI clinical transcriptions and EHR sync.',
      tags: ['React Native', 'WebRTC', 'AWS Health', 'Node.js'],
    },
  ];

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(p => p.categoryKey === filter);

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-slate-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-[#0B69FF] text-xs font-mono uppercase tracking-widest font-bold">
              Featured Case Studies
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
              Proven impact in <span className="text-gradient-technoit">mission-critical scale.</span>
            </h2>
          </div>

          <div className="flex items-center gap-1.5 p-1.5 rounded-2xl bg-white border border-slate-200 shadow-sm shrink-0">
            {[
              { key: 'all', label: 'All Projects' },
              { key: 'web', label: 'Web & Cloud' },
              { key: 'mobile', label: 'Mobile Apps' },
              { key: 'ai', label: 'AI & Automation' },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setFilter(tab.key as any)}
                className={`relative px-4 py-2 rounded-xl text-xs font-bold transition-all duration-300 ${
                  filter === tab.key
                    ? 'text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {filter === tab.key && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-[#0B69FF] rounded-xl shadow-md shadow-blue-500/25"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                onClick={() => onSelectProject(project)}
                className="technoit-card rounded-3xl p-8 relative flex flex-col justify-between cursor-pointer group"
              >
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-[#0B69FF] uppercase tracking-widest font-bold">
                      {project.category}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-[#0B69FF] group-hover:bg-[#0B69FF] group-hover:text-white transition-all shadow-sm">
                      <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                    <div className="text-3xl font-bold font-mono text-slate-900 tabular-nums">
                      {project.metric}
                    </div>
                    <div className="text-xs text-slate-500 font-semibold mt-0.5">
                      {project.metricLabel}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-slate-900 group-hover:text-[#0B69FF] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-slate-600 line-clamp-2 leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-100 flex flex-wrap gap-2">
                  {project.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200 text-slate-700 text-[11px] font-mono font-bold"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
};
