import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronRight,
  Factory,
  GraduationCap,
  HeartPulse,
  Landmark,
  ShoppingCart,
  Truck,
} from 'lucide-react';
import { INDUSTRIES_DATA, IndustryItem } from '../data/cloudrData';
import opsCenterImg from '../assets/images/enterprise_ops_vibrant_1798624387353.jpg';
import smartCityImg from '../assets/images/industry_smart_city_1798624662376.jpg';
import companyHqImg from '../assets/images/company_hq_vibrant_1798624386945.jpg';
import companyTeamImg from '../assets/images/company_collaboration_team_1798624018606.jpg';

interface IndustriesPageProps {
  onOpenQuote: () => void;
}

const iconMap: Record<IndustryItem['icon'], React.ElementType> = {
  Building2,
  HeartPulse,
  Landmark,
  ShoppingCart,
  Factory,
  Truck,
  GraduationCap,
};

export const IndustriesPage: React.FC<IndustriesPageProps> = ({ onOpenQuote }) => {
  const { slug } = useParams<{ slug?: string }>();
  const industry = slug ? INDUSTRIES_DATA.find((i) => i.slug === slug) : undefined;

  if (!slug || !industry) {
    return (
      <div className="pt-28 pb-24 min-h-screen bg-[#F4F7FB] dark:bg-[#0B1D36] text-slate-900 dark:text-white transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
            <Link to="/" className="hover:text-[#1D54A6] dark:hover:text-sky-300">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#1D54A6] dark:text-sky-300 font-bold">Industries Overview</span>
          </nav>

          <div className="bg-gradient-to-br from-[#0B1D36] via-[#122C4F] to-[#1B3D68] rounded-[2rem] overflow-hidden text-white shadow-2xl grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-7 p-9 sm:p-12 space-y-4 flex flex-col justify-center">
              <span className="text-xs font-mono uppercase tracking-widest text-sky-300 font-bold">
                Industries We Serve
              </span>
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-balance">
                Built for your world.
              </h1>
              <p className="text-slate-200 text-base sm:text-lg leading-relaxed max-w-2xl">
                Dedicated cloud, AI, data, and engineering programs designed around the operational and regulatory realities of seven core sectors.
              </p>
            </div>
            <div className="lg:col-span-5 relative min-h-[250px] bg-[#0B1D36]">
              <img
                src={smartCityImg}
                alt="Vibrant connected smart city skyline at twilight"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1D36]/60 via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#122C4F]/55 lg:via-transparent" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {INDUSTRIES_DATA.map((item, idx) => {
              const Icon = iconMap[item.icon] || Building2;
              return (
                <motion.div
                  key={item.slug}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                >
                  <Link
                    to={`/industries/${item.slug}`}
                    className="h-full bg-white dark:bg-[#112847] rounded-3xl overflow-hidden border border-slate-200/80 dark:border-slate-700/60 shadow-lg hover:-translate-y-1.5 hover:border-[#1D54A6]/50 transition-all duration-300 flex flex-col justify-between group"
                  >
                    <div className="h-44 overflow-hidden bg-[#1B314E] relative">
                      <img
                        src={item.image}
                        alt={item.pageHeading}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0B1D36]/80 via-transparent to-transparent" />
                      <div className="absolute bottom-4 left-5 flex items-center gap-2 text-white">
                        <div className="w-9 h-9 rounded-xl bg-[#1D54A6] flex items-center justify-center shadow">
                          <Icon className="w-4 h-4" />
                        </div>
                        <span className="text-[11px] font-mono uppercase tracking-wider text-sky-200 font-bold">
                          {item.name}
                        </span>
                      </div>
                    </div>

                    <div className="p-7 flex-1 flex flex-col justify-between space-y-5">
                      <div className="space-y-2">
                        <h2 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-[#1D54A6] dark:group-hover:text-sky-300 transition-colors">
                          {item.pageHeading}
                        </h2>
                        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                          {item.shortDesc}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-[#1D54A6] dark:text-sky-300">
                        <span>Explore Industry</span>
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

  const Icon = iconMap[industry.icon] || Building2;

  return (
    <div className="pt-28 pb-24 min-h-screen bg-[#F4F7FB] dark:bg-[#0B1D36] text-slate-900 dark:text-white transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
            <Link to="/" className="hover:text-[#1D54A6] dark:hover:text-sky-300">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link to="/industries" className="hover:text-[#1D54A6] dark:hover:text-sky-300">Industries</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#1D54A6] dark:text-sky-300 font-bold">{industry.name}</span>
          </nav>

          <Link
            to="/industries"
            className="inline-flex items-center gap-2 text-xs font-bold text-[#1D54A6] dark:text-sky-300 hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to All Industries
          </Link>
        </div>

        {/* Hero */}
        <div className="bg-gradient-to-br from-[#0B1D36] via-[#122C4F] to-[#1B3D68] rounded-3xl overflow-hidden text-white shadow-2xl grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-7 p-9 sm:p-12 space-y-6">
            <div className="inline-flex items-center gap-2 text-sky-300 text-xs font-mono uppercase tracking-widest font-bold">
              <Icon className="w-4 h-4" />
              <span>{industry.name}</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">{industry.pageHeading}</h1>
            <h2 className="text-lg sm:text-xl font-semibold text-sky-200">{industry.headline}</h2>
            <p className="text-slate-200 text-sm sm:text-base leading-relaxed">{industry.description}</p>
            <button
              onClick={onOpenQuote}
              className="px-7 py-3.5 rounded-full bg-gradient-to-r from-[#18458B] to-[#2563EB] hover:from-[#1E40AF] hover:to-[#1D54A6] text-white font-bold text-sm shadow-lg inline-flex items-center gap-2 transition-all"
            >
              <span>Discuss {industry.name} Solutions</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="lg:col-span-5 relative min-h-[260px]">
            <img
              src={industry.image}
              alt={industry.pageHeading}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {industry.stats.map((stat) => (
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

        {/* Challenges & Solutions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white dark:bg-[#112847] rounded-3xl p-8 border border-slate-200/80 dark:border-slate-700/60 shadow-lg space-y-5">
            <h2 className="text-2xl font-extrabold text-[#1D54A6] dark:text-sky-300">Key Industry Challenges</h2>
            <div className="space-y-4">
              {industry.challenges.map((ch) => (
                <div
                  key={ch.title}
                  className="p-5 rounded-2xl bg-[#F4F7FB] dark:bg-[#0B1D36] border border-slate-200/80 dark:border-slate-700/60 space-y-1.5"
                >
                  <h3 className="font-bold text-slate-900 dark:text-white">{ch.title}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300">{ch.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-[#112847] rounded-3xl p-8 border border-slate-200/80 dark:border-slate-700/60 shadow-lg space-y-5">
            <h2 className="text-2xl font-extrabold text-[#1D54A6] dark:text-sky-300">Zion Logic Solutions</h2>
            <div className="space-y-4">
              {industry.solutions.map((sol) => (
                <div
                  key={sol.title}
                  className="p-5 rounded-2xl bg-[#F4F7FB] dark:bg-[#0B1D36] border border-slate-200/80 dark:border-slate-700/60 space-y-1.5"
                >
                  <h3 className="font-bold text-slate-900 dark:text-white">{sol.title}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300">{sol.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Visual Sector Execution Band */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            { img: companyHqImg, label: 'Strategy', title: 'Enterprise Architecture' },
            { img: companyTeamImg, label: 'Collaboration', title: 'Embedded Domain Squads' },
            { img: opsCenterImg, label: 'Operations', title: 'Always-On Governance' },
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

        {/* Use Cases & Benefits */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white dark:bg-[#112847] rounded-3xl p-8 border border-slate-200/80 dark:border-slate-700/60 shadow-lg space-y-4">
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">Priority Use Cases</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {industry.useCases.map((uc) => (
                <div
                  key={uc}
                  className="px-4 py-3 rounded-xl bg-[#F4F7FB] dark:bg-[#0B1D36] border border-slate-200/80 dark:border-slate-700/60 text-sm font-semibold text-slate-800 dark:text-slate-200"
                >
                  {uc}
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-[#112847] rounded-3xl p-8 border border-slate-200/80 dark:border-slate-700/60 shadow-lg space-y-4">
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">Enterprise Benefits</h2>
            <ul className="space-y-3">
              {industry.benefits.map((b) => (
                <li key={b} className="flex items-start gap-3 text-sm text-slate-700 dark:text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-[#1D54A6] dark:text-sky-300 shrink-0 mt-0.5" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
