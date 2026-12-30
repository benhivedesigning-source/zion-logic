import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  CheckCircle2,
  ChevronRight,
  Cloud,
  Code2,
  Database,
  Layers,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { SERVICES_DATA, ServiceItem } from '../data/cloudrData';
import datacenterImg from '../assets/images/cloud_infra_vibrant_1798624385720.jpg';
import aiWorkspaceImg from '../assets/images/careers_growth_studio_1798624659547.jpg';
import opsCenterImg from '../assets/images/enterprise_ops_vibrant_1798624387353.jpg';

interface ServicesPageProps {
  onOpenQuote: () => void;
}

const iconMap: Record<ServiceItem['icon'], React.ElementType> = {
  Cloud,
  ShieldCheck,
  Bot,
  Database,
  Code2,
  Users,
};

export const ServicesPage: React.FC<ServicesPageProps> = ({ onOpenQuote }) => {
  const { slug } = useParams<{ slug?: string }>();
  const service = slug ? SERVICES_DATA.find((s) => s.slug === slug) : undefined;

  if (!slug || !service) {
    return (
      <div className="pt-28 pb-24 min-h-screen bg-[#F4F7FB] dark:bg-[#0B1D36] text-slate-900 dark:text-white transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
            <Link to="/" className="hover:text-[#1D54A6] dark:hover:text-sky-300">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#1D54A6] dark:text-sky-300 font-bold">Services Overview</span>
          </nav>

          <div className="bg-gradient-to-br from-[#0B1D36] via-[#122C4F] to-[#1B3D68] rounded-[2rem] overflow-hidden text-white shadow-2xl grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-7 p-9 sm:p-12 space-y-4 flex flex-col justify-center">
              <span className="text-xs font-mono uppercase tracking-widest text-sky-300 font-bold">
                Zion Logic Engineering Capabilities
              </span>
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-balance">
                Capabilities for a more resilient tomorrow.
              </h1>
              <p className="text-slate-200 text-base sm:text-lg leading-relaxed max-w-2xl">
                Explore six integrated practices spanning multi-cloud infrastructure, 24/7 managed operations, agentic AI, mission-critical databases, custom software engineering, and vetted technical talent.
              </p>
            </div>
            <div className="lg:col-span-5 relative min-h-[250px] bg-[#0B1D36]">
              <img
                src={datacenterImg}
                alt="Enterprise cloud infrastructure data center"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1D36]/60 via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#122C4F]/55 lg:via-transparent" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES_DATA.map((item, idx) => {
              const Icon = iconMap[item.icon] || Cloud;
              return (
                <motion.div
                  key={item.slug}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                >
                  <Link
                    to={`/services/${item.slug}`}
                    className="h-full bg-white dark:bg-[#112847] rounded-3xl overflow-hidden border border-slate-200/80 dark:border-slate-700/60 shadow-lg hover:-translate-y-1.5 hover:border-[#1D54A6]/50 transition-all duration-300 flex flex-col justify-between group"
                  >
                    <div className="h-44 overflow-hidden bg-[#1B314E] relative">
                      <img
                        src={item.image}
                        alt={item.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0B1D36]/80 via-transparent to-transparent" />
                      <div className="absolute bottom-4 left-5 flex items-center gap-2 text-white">
                        <div className="w-9 h-9 rounded-xl bg-[#1D54A6] flex items-center justify-center shadow">
                          <Icon className="w-4 h-4" />
                        </div>
                        <span className="text-[11px] font-mono uppercase tracking-wider text-sky-200 font-bold">
                          {item.classification}
                        </span>
                      </div>
                    </div>

                    <div className="p-7 flex-1 flex flex-col justify-between space-y-5">
                      <div className="space-y-2">
                        <h2 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-[#1D54A6] dark:group-hover:text-sky-300 transition-colors">
                          {item.title}
                        </h2>
                        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                          {item.shortDesc}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-[#1D54A6] dark:text-sky-300">
                        <span>View Service Details</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  const Icon = iconMap[service.icon] || Cloud;

  return (
    <div className="pt-28 pb-24 min-h-screen bg-[#F4F7FB] dark:bg-[#0B1D36] text-slate-900 dark:text-white transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
            <Link to="/" className="hover:text-[#1D54A6] dark:hover:text-sky-300">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link to="/services" className="hover:text-[#1D54A6] dark:hover:text-sky-300">Services</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#1D54A6] dark:text-sky-300 font-bold">{service.title}</span>
          </nav>

          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-xs font-bold text-[#1D54A6] dark:text-sky-300 hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to All Services
          </Link>
        </div>

        {/* Hero Card */}
        <div className="bg-gradient-to-br from-[#0B1D36] via-[#122C4F] to-[#1B3D68] rounded-3xl overflow-hidden text-white shadow-2xl grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-7 p-9 sm:p-12 space-y-6">
            <div className="inline-flex items-center gap-2 text-sky-300 text-xs font-mono uppercase tracking-widest font-bold">
              <Icon className="w-4 h-4" />
              <span>{service.classification}</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">{service.title}</h1>
            <h2 className="text-lg sm:text-xl font-semibold text-sky-200">{service.headline}</h2>
            <p className="text-slate-200 text-sm sm:text-base leading-relaxed">{service.description}</p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={onOpenQuote}
                className="px-7 py-3.5 rounded-full bg-gradient-to-r from-[#18458B] to-[#2563EB] hover:from-[#1E40AF] hover:to-[#1D54A6] text-white font-bold text-sm shadow-lg inline-flex items-center gap-2 transition-all"
              >
                <span>Talk to an expert</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div className="lg:col-span-5 relative min-h-[260px]">
            <img
              src={service.image}
              alt={service.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#122C4F]/60 via-transparent to-transparent lg:block hidden" />
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {service.stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-white dark:bg-[#112847] rounded-3xl p-7 border border-slate-200/80 dark:border-slate-700/60 shadow-lg text-center"
            >
              <div className="text-3xl sm:text-4xl font-extrabold font-mono text-[#1D54A6] dark:text-sky-300 tabular-nums">
                {stat.value}
              </div>
              <div className="text-sm font-bold text-slate-700 dark:text-slate-200 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Capabilities */}
        <div className="space-y-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1D54A6] dark:text-sky-300">
            Core Capabilities
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {service.capabilities.map((cap) => (
              <div
                key={cap.title}
                className="bg-white dark:bg-[#112847] rounded-3xl p-7 border border-slate-200/80 dark:border-slate-700/60 shadow-lg space-y-2"
              >
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">{cap.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{cap.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Visual Engineering Delivery Band */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            { img: datacenterImg, label: 'Infrastructure', title: 'Cloud-Native Foundations' },
            { img: aiWorkspaceImg, label: 'Engineering', title: 'Modern Delivery Studios' },
            { img: opsCenterImg, label: 'Reliability', title: '24/7 Global Operations' },
          ].map((tile) => (
            <div
              key={tile.label}
              className="relative h-52 rounded-3xl overflow-hidden shadow-lg border border-slate-200/80 dark:border-slate-700/60 bg-[#0B1D36] group"
            >
              <img
                src={tile.img}
                alt={tile.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1D36]/85 via-[#0B1D36]/20 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <span className="text-[11px] font-mono uppercase tracking-widest text-sky-300 font-bold block">
                  {tile.label}
                </span>
                <span className="text-base font-bold">{tile.title}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Architecture & Outcomes */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 bg-white dark:bg-[#112847] rounded-3xl p-8 border border-slate-200/80 dark:border-slate-700/60 shadow-lg space-y-5">
            <h2 className="text-2xl font-extrabold text-[#1D54A6] dark:text-sky-300 flex items-center gap-2">
              <Layers className="w-5 h-5" />
              Reference Architecture
            </h2>
            <div className="space-y-4">
              {service.architecture.map((arch, idx) => (
                <div
                  key={arch.layer}
                  className="p-4 rounded-2xl bg-[#F4F7FB] dark:bg-[#0B1D36] border border-slate-200/80 dark:border-slate-700/60"
                >
                  <div className="text-xs font-mono uppercase tracking-wider text-[#1D54A6] dark:text-sky-300 font-bold">
                    Layer 0{idx + 1} · {arch.layer}
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">{arch.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-white dark:bg-[#112847] rounded-3xl p-8 border border-slate-200/80 dark:border-slate-700/60 shadow-lg space-y-6">
            <div className="space-y-4">
              <h2 className="text-2xl font-extrabold text-[#1D54A6] dark:text-sky-300">Business Outcomes</h2>
              <ul className="space-y-3">
                {service.outcomes.map((outcome) => (
                  <li key={outcome} className="flex items-start gap-3 text-sm text-slate-700 dark:text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-[#1D54A6] dark:text-sky-300 shrink-0 mt-0.5" />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
              <h3 className="text-xs font-mono uppercase tracking-wider font-bold text-slate-500 dark:text-slate-400">
                Key Technologies
              </h3>
              <div className="flex flex-wrap gap-2">
                {service.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs font-mono px-3 py-1.5 rounded-lg bg-[#F4F7FB] dark:bg-[#17365E] text-slate-700 dark:text-sky-200 border border-slate-200 dark:border-slate-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
