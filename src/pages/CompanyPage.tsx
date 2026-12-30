import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  ChevronRight,
  Handshake,
  Layers,
  ShieldCheck,
  Users,
} from 'lucide-react';
import {
  COMPANY_MENU,
  COMPANY_STATS,
  EXPERTISE_AREAS,
  LEADERSHIP_TEAM,
  OPERATING_PILLARS,
  STRATEGIC_PARTNERS,
} from '../data/cloudrData';
import companyHqImg from '../assets/images/company_hq_vibrant_1798624386945.jpg';
import companyHqCoolImg from '../assets/images/company_hq_architecture_1798624017662.jpg';
import companyTeamImg from '../assets/images/company_team_vibrant_1798624387228.jpg';
import companyCollabImg from '../assets/images/company_collaboration_team_1798624018606.jpg';
import datacenterImg from '../assets/images/cloud_infra_vibrant_1798624385720.jpg';
import datacenterCoolImg from '../assets/images/cloud_datacenter_aisle_1798624020274.jpg';
import aiWorkspaceImg from '../assets/images/ai_studio_vibrant_1798624387825.jpg';
import aiWorkspaceCoolImg from '../assets/images/ai_engineering_workspace_1798624020214.jpg';
import opsCenterImg from '../assets/images/enterprise_ops_vibrant_1798624387353.jpg';
import opsCenterCoolImg from '../assets/images/enterprise_operations_center_1798624020058.jpg';
import careersImg from '../assets/images/careers_growth_studio_1798624659547.jpg';
import leadershipHeroImg from '../assets/images/leadership_summit_stage_1798624660547.jpg';
import partnersHeroImg from '../assets/images/cloud_partners_ecosystem_1798624660621.jpg';
import cyberImg from '../assets/images/portfolio_cyber_security_1798434081906.jpg';
import fintechImg from '../assets/images/portfolio_fintech_core_1798430820608.jpg';
import iotImg from '../assets/images/portfolio_smart_iot_1798434081602.jpg';
import logisticsImg from '../assets/images/portfolio_logistics_app_1798430820903.jpg';
import healthcareImg from '../assets/images/portfolio_ai_healthcare_1798434082933.jpg';
import brandImg from '../assets/images/portfolio_brand_identity_1798434081109.jpg';

const EXPERTISE_IMAGES = [datacenterCoolImg, healthcareImg, fintechImg, cyberImg, opsCenterImg, iotImg];
const PARTNER_IMAGES = [datacenterImg, companyHqCoolImg, logisticsImg, fintechImg];
const PILLAR_IMAGES = [companyCollabImg, aiWorkspaceCoolImg, brandImg, opsCenterCoolImg];

interface CompanyPageProps {
  onOpenQuote: () => void;
}

export const CompanyPage: React.FC<CompanyPageProps> = ({ onOpenQuote }) => {
  const { slug = 'about' } = useParams<{ slug?: string }>();
  const currentTab = COMPANY_MENU.find((m) => m.slug === slug) || COMPANY_MENU[0];

  return (
    <div className="pt-28 pb-24 min-h-screen bg-[#F4F7FB] dark:bg-[#0B1D36] text-slate-900 dark:text-white transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
          <Link to="/" className="hover:text-[#1D54A6] dark:hover:text-sky-300 transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span>Company</span>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#1D54A6] dark:text-sky-300 font-bold">{currentTab.name}</span>
        </nav>

        {/* Submenu Navigation Tabs */}
        <div className="flex flex-wrap gap-2">
          {COMPANY_MENU.map((item) => {
            const active = item.slug === currentTab.slug;
            return (
              <Link
                key={item.slug}
                to={item.path}
                className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all ${
                  active
                    ? 'bg-[#1D54A6] text-white shadow-md'
                    : 'bg-white dark:bg-[#112847] text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:border-[#1D54A6]/50'
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </div>

        {/* ABOUT ZION LOGIC */}
        {currentTab.slug === 'about' && (
          <div className="space-y-16">
            <div className="bg-gradient-to-br from-[#0B1D36] via-[#122C4F] to-[#1B3D68] rounded-[2rem] overflow-hidden text-white shadow-2xl grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-7 p-9 sm:p-14 space-y-6 flex flex-col justify-center">
                <div className="inline-flex items-center gap-2 text-sky-300 text-xs font-mono uppercase tracking-widest font-bold">
                  <Building2 className="w-4 h-4" />
                  <span>About Zion Logic Global Systems</span>
                </div>
                <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight max-w-3xl text-balance">
                  25+ Years of Engineering & AI Innovation.
                </h1>
                <p className="text-slate-200 text-base sm:text-lg max-w-2xl leading-relaxed">
                  Zion Logic Global Systems partners with enterprises worldwide to connect cloud infrastructure, governed data platforms, and autonomous AI into resilient digital foundations. From architecture discovery to 24/7 managed operations, our teams turn technical complexity into measurable momentum.
                </p>
                <div className="flex flex-wrap gap-4 pt-2">
                  <button
                    onClick={onOpenQuote}
                    className="px-7 py-3.5 rounded-full bg-gradient-to-r from-[#18458B] to-[#2563EB] hover:from-[#1E40AF] hover:to-[#1D54A6] text-white font-bold text-sm shadow-lg inline-flex items-center gap-2 transition-all"
                  >
                    <span>Talk to an expert</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <Link
                    to="/services"
                    className="px-7 py-3.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-sm transition-all"
                  >
                    Explore Capabilities
                  </Link>
                </div>
              </div>
              <div className="lg:col-span-5 relative min-h-[280px] lg:min-h-full bg-[#0B1D36]">
                <img
                  src={companyHqImg}
                  alt="Zion Logic Global Systems modern glass headquarters atrium"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1D36]/70 via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#122C4F]/55 lg:via-transparent" />
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {COMPANY_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="bg-white dark:bg-[#112847] rounded-3xl p-7 border border-slate-200/80 dark:border-slate-700/60 shadow-lg space-y-2"
                >
                  <div className="text-4xl font-extrabold font-mono text-[#1D54A6] dark:text-sky-300 tabular-nums">
                    {stat.value}
                  </div>
                  <div className="font-bold text-slate-900 dark:text-white">{stat.label}</div>
                  <p className="text-xs text-slate-600 dark:text-slate-300">{stat.subtext}</p>
                </div>
              ))}
            </div>

            {/* Mission & Story with Editorial Photography */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-5 rounded-3xl overflow-hidden shadow-xl border border-slate-200/80 dark:border-slate-700/60 bg-[#0B1D36] min-h-[280px] relative">
                <img
                  src={companyTeamImg}
                  alt="Zion Logic enterprise architects collaborating on cloud strategy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1D36]/80 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <span className="text-[11px] font-mono uppercase tracking-widest text-sky-300 font-bold block">
                    Global Delivery Teams
                  </span>
                  <p className="text-sm font-semibold mt-1">
                    Architecting resilient cloud & AI platforms across 600+ enterprise clients.
                  </p>
                </div>
              </div>
              <div className="lg:col-span-7 grid grid-cols-1 gap-6">
                <div className="bg-white dark:bg-[#112847] rounded-3xl p-8 border border-slate-200/80 dark:border-slate-700/60 shadow-lg space-y-3">
                  <h2 className="text-2xl font-extrabold text-[#1D54A6] dark:text-sky-300">Our Story</h2>
                  <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
                    Built on more than two decades of enterprise engineering heritage, Zion Logic Global Systems supports 600+ global clients across regulated industries. We combine deep cloud infrastructure roots with applied data intelligence and production agentic AI delivery.
                  </p>
                </div>
                <div className="bg-white dark:bg-[#112847] rounded-3xl p-8 border border-slate-200/80 dark:border-slate-700/60 shadow-lg space-y-3">
                  <h2 className="text-2xl font-extrabold text-[#1D54A6] dark:text-sky-300">Our Mission</h2>
                  <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
                    To serve as one unified engineering partner across every layer of transformation—delivering secure multi-cloud architectures, trusted data ecosystems, and reliable 24/7 operations that help organizations move faster with confidence.
                  </p>
                </div>
              </div>
            </div>

            {/* Operating Pillars with Visual Headers */}
            <div className="space-y-8">
              <div className="space-y-2">
                <span className="text-xs font-mono uppercase tracking-widest text-amber-600 dark:text-amber-400 font-bold">
                  Operating Methodology
                </span>
                <h2 className="text-3xl font-extrabold text-[#1D54A6] dark:text-sky-300">
                  A proven approach. Built around you.
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {OPERATING_PILLARS.map((pillar, idx) => (
                  <div
                    key={pillar.step}
                    className="bg-white dark:bg-[#112847] rounded-3xl overflow-hidden border border-slate-200/80 dark:border-slate-700/60 shadow-lg flex flex-col group"
                  >
                    <div className="h-36 overflow-hidden relative bg-[#0B1D36]">
                      <img
                        src={PILLAR_IMAGES[idx % PILLAR_IMAGES.length]}
                        alt={pillar.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0B1D36]/75 via-transparent to-transparent" />
                      <span className="absolute bottom-3 left-5 font-mono text-xs font-extrabold text-sky-300">
                        Phase {pillar.step}
                      </span>
                    </div>
                    <div className="p-6 space-y-2.5 flex-1">
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white">{pillar.title}</h3>
                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Careers Split Feature */}
            <div id="careers" className="bg-white dark:bg-[#112847] rounded-3xl overflow-hidden border border-slate-200/80 dark:border-slate-700/60 shadow-lg grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-7 p-8 sm:p-10 space-y-4 flex flex-col justify-center">
                <div className="flex items-center gap-2 text-[#1D54A6] dark:text-sky-300">
                  <Award className="w-5 h-5" />
                  <h2 className="text-2xl font-extrabold">Careers at Zion Logic</h2>
                </div>
                <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed">
                  We welcome cloud architects, AI engineers, full-stack developers, database specialists, and SREs passionate about solving mission-critical enterprise challenges alongside senior mentors across global delivery hubs.
                </p>
                <div className="pt-1">
                  <button
                    onClick={onOpenQuote}
                    className="inline-flex items-center gap-2 text-sm font-bold text-[#1D54A6] dark:text-sky-300 hover:gap-3 transition-all"
                  >
                    <span>Connect with our talent team</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="lg:col-span-5 relative min-h-[240px] bg-[#0B1D36]">
                <img
                  src={careersImg}
                  alt="Zion Logic engineers mentoring and sketching cloud architecture in a sunlit loft studio"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div id="privacy" className="bg-white dark:bg-[#112847] rounded-2xl p-6 border border-slate-200/80 dark:border-slate-700/60 space-y-2">
                <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#1D54A6] dark:text-sky-300" />
                  Privacy Notice
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  Zion Logic Global Systems Inc. safeguards submitted contact information strictly for responding to project inquiries and service communications.
                </p>
              </div>
              <div id="terms" className="bg-white dark:bg-[#112847] rounded-2xl p-6 border border-slate-200/80 dark:border-slate-700/60 space-y-2">
                <h3 className="font-bold text-slate-900 dark:text-white">Terms of Use</h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  Content on this website is provided for enterprise informational purposes regarding Zion Logic Global Systems services, products, and industries.
                </p>
              </div>
              <div id="cookies" className="bg-white dark:bg-[#112847] rounded-2xl p-6 border border-slate-200/80 dark:border-slate-700/60 space-y-2">
                <h3 className="font-bold text-slate-900 dark:text-white">Cookies Policy</h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  Essential preferences such as light and dark interface mode may be stored locally in your browser to preserve a consistent browsing experience.
                </p>
              </div>
              <div id="cookie-preferences" className="bg-white dark:bg-[#112847] rounded-2xl p-6 border border-slate-200/80 dark:border-slate-700/60 space-y-2">
                <h3 className="font-bold text-slate-900 dark:text-white">Cookie Preferences</h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  You can manage or clear site preferences at any time directly within your browser settings. No third-party advertising trackers are active.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* LEADERSHIP */}
        {currentTab.slug === 'leadership' && (
          <div className="space-y-12">
            <div className="bg-gradient-to-br from-[#0B1D36] via-[#122C4F] to-[#1B3D68] rounded-[2rem] overflow-hidden text-white shadow-2xl grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-7 p-9 sm:p-12 space-y-4 flex flex-col justify-center">
                <div className="inline-flex items-center gap-2 text-sky-300 text-xs font-mono uppercase tracking-widest font-bold">
                  <Users className="w-4 h-4" />
                  <span>Leadership</span>
                </div>
                <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-balance">
                  Experience that turns enterprise complexity into direction.
                </h1>
                <p className="text-slate-200 text-base sm:text-lg leading-relaxed">
                  Our leadership practices unite platform engineering, applied AI innovation, solutions architecture, and 24/7 global operations.
                </p>
              </div>
              <div className="lg:col-span-5 relative min-h-[250px] bg-[#0B1D36]">
                <img
                  src={leadershipHeroImg}
                  alt="Executive leadership strategy roundtable overlooking twilight skyline"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1D36]/60 via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#122C4F]/55 lg:via-transparent" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {LEADERSHIP_TEAM.map((leader, idx) => (
                <motion.div
                  key={leader.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="bg-white dark:bg-[#112847] rounded-3xl p-7 border border-slate-200/80 dark:border-slate-700/60 shadow-lg flex flex-col sm:flex-row gap-6"
                >
                  <div className="w-full sm:w-40 aspect-square rounded-2xl overflow-hidden shrink-0 bg-[#1B314E] border border-slate-200/70 dark:border-slate-700/60">
                    <img
                      src={leader.image}
                      alt={`${leader.name} — ${leader.role}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="space-y-3 flex-1">
                    <div>
                      <h2 className="text-xl font-bold text-slate-900 dark:text-white">{leader.name}</h2>
                      <p className="text-xs font-mono uppercase tracking-widest text-[#1D54A6] dark:text-sky-300 font-bold mt-1">
                        {leader.role}
                      </p>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{leader.bio}</p>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {leader.focus.map((item) => (
                        <span
                          key={item}
                          className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-[#F4F7FB] dark:bg-[#17365E] text-slate-700 dark:text-sky-200 border border-slate-200 dark:border-slate-700"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* OUR EXPERTISE */}
        {currentTab.slug === 'expertise' && (
          <div className="space-y-12">
            <div className="bg-gradient-to-br from-[#0B1D36] via-[#122C4F] to-[#1B3D68] rounded-[2rem] overflow-hidden text-white shadow-2xl grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-7 p-9 sm:p-12 space-y-4 flex flex-col justify-center">
                <div className="inline-flex items-center gap-2 text-sky-300 text-xs font-mono uppercase tracking-widest font-bold">
                  <Layers className="w-4 h-4" />
                  <span>Our Expertise</span>
                </div>
                <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-balance">
                  Deep domain capabilities across cloud, AI, data, and reliability.
                </h1>
                <p className="text-slate-200 text-base sm:text-lg leading-relaxed">
                  Six core engineering disciplines working together to modernize legacy systems and power intelligent enterprise operations.
                </p>
              </div>
              <div className="lg:col-span-5 relative min-h-[250px] bg-[#0B1D36]">
                <img
                  src={aiWorkspaceImg}
                  alt="AI and cloud engineering studio"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1D36]/60 via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#122C4F]/55 lg:via-transparent" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {EXPERTISE_AREAS.map((area, idx) => (
                <div
                  key={area.id}
                  className="bg-white dark:bg-[#112847] rounded-3xl overflow-hidden border border-slate-200/80 dark:border-slate-700/60 shadow-lg flex flex-col justify-between group"
                >
                  <div className="h-44 overflow-hidden relative bg-[#0B1D36]">
                    <img
                      src={EXPERTISE_IMAGES[idx % EXPERTISE_IMAGES.length]}
                      alt={area.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B1D36]/75 via-transparent to-transparent" />
                    <span className="absolute bottom-3 left-5 text-xs font-mono font-extrabold text-sky-300">
                      Discipline {area.id}
                    </span>
                  </div>
                  <div className="p-7 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <h2 className="text-xl font-bold text-slate-900 dark:text-white">{area.title}</h2>
                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {area.description}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-3 border-t border-slate-100 dark:border-slate-800 text-[11px] font-mono text-[#1D54A6] dark:text-sky-300">
                      {area.tags.map((tag, ti) => (
                        <React.Fragment key={tag}>
                          {ti > 0 && <span className="text-slate-300 dark:text-slate-600">·</span>}
                          <span>{tag}</span>
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PARTNERS */}
        {currentTab.slug === 'partners' && (
          <div className="space-y-12">
            <div className="bg-gradient-to-br from-[#0B1D36] via-[#122C4F] to-[#1B3D68] rounded-[2rem] overflow-hidden text-white shadow-2xl grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-7 p-9 sm:p-12 space-y-4 flex flex-col justify-center">
                <div className="inline-flex items-center gap-2 text-sky-300 text-xs font-mono uppercase tracking-widest font-bold">
                  <Handshake className="w-4 h-4" />
                  <span>Strategic Ecosystem Partners</span>
                </div>
                <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-balance">
                  Verified technology architectures with leading cloud platforms.
                </h1>
                <p className="text-slate-200 text-base sm:text-lg leading-relaxed">
                  Our certified engineering teams design, migrate, and operate mission-critical platforms across AWS, Microsoft Azure, Google Cloud Platform, and Snowflake Data Cloud.
                </p>
              </div>
              <div className="lg:col-span-5 relative min-h-[250px] bg-[#0B1D36]">
                <img
                  src={partnersHeroImg}
                  alt="Interconnected global cloud partner ecosystem visualization"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1D36]/60 via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#122C4F]/55 lg:via-transparent" />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {STRATEGIC_PARTNERS.map((partner, idx) => (
                <div
                  key={partner.name}
                  className="bg-white dark:bg-[#112847] rounded-3xl overflow-hidden border border-slate-200/80 dark:border-slate-700/60 shadow-lg flex flex-col group"
                >
                  <div className="h-44 overflow-hidden relative bg-[#0B1D36]">
                    <img
                      src={PARTNER_IMAGES[idx % PARTNER_IMAGES.length]}
                      alt={`${partner.name} cloud architecture`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B1D36]/85 via-[#0B1D36]/25 to-transparent" />
                    <div className="absolute bottom-4 left-6 right-6 text-white">
                      <span className="text-[11px] font-mono uppercase tracking-widest text-sky-300 font-bold block">
                        {partner.tier}
                      </span>
                      <h2 className="text-2xl font-extrabold">{partner.name}</h2>
                    </div>
                  </div>
                  <div className="p-8 space-y-5 flex-1">
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {partner.description}
                    </p>
                  <div className="bg-[#F4F7FB] dark:bg-[#0B1D36] rounded-2xl p-4 border border-slate-200/80 dark:border-slate-700/60 text-xs text-slate-700 dark:text-slate-200 leading-relaxed">
                    <span className="font-bold text-[#1D54A6] dark:text-sky-300 block mb-1">Architecture Highlight</span>
                    {partner.architectureHighlight}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    <div className="space-y-2">
                      <h3 className="text-xs font-mono uppercase tracking-wider font-bold text-slate-500 dark:text-slate-400">
                        Capabilities
                      </h3>
                      <ul className="space-y-1.5">
                        {partner.capabilities.map((cap) => (
                          <li key={cap} className="text-xs text-slate-700 dark:text-slate-200 flex items-center gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#1D54A6] dark:text-sky-300 shrink-0" />
                            <span>{cap}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-xs font-mono uppercase tracking-wider font-bold text-slate-500 dark:text-slate-400">
                        Certifications
                      </h3>
                      <ul className="space-y-1.5">
                        {partner.certifications.map((cert) => (
                          <li key={cert} className="text-xs text-slate-700 dark:text-slate-200 flex items-center gap-2">
                            <Award className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                            <span>{cert}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
