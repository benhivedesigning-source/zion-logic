import React from 'react';

export const TechMarquee: React.FC = () => {
  const technologies = [
    'React',
    'Next.js',
    'Node.js',
    'Python',
    'AWS',
    'Azure',
    'Kubernetes',
    'Flutter',
    'OpenAI / LLMs',
    'Docker',
    'TypeScript',
    'GraphQL',
    'PostgreSQL',
    'Terraform',
  ];

  return (
    <div className="py-12 border-y border-slate-200 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 text-center">
        <p className="text-xs font-mono uppercase tracking-widest text-slate-500 font-bold">
          Trusted By Leading Tech Enterprises & Scale-Ups Worldwide
        </p>
      </div>

      <div className="flex overflow-x-hidden relative w-full group">
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

        <div className="flex animate-marquee whitespace-nowrap gap-8 items-center py-2">
          {technologies.concat(technologies).map((tech, index) => (
            <div
              key={index}
              className="px-6 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-700 font-mono text-sm tracking-wide shadow-sm hover:border-[#0B69FF] hover:text-[#0B69FF] transition-all duration-300 hover:scale-105 cursor-pointer font-bold"
            >
              {tech}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
