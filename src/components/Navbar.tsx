import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Menu,
  X,
  ChevronDown,
  Sun,
  Moon,
  Search,
  ArrowRight,
  Building2,
  Users,
  Layers,
  Handshake,
  Cloud,
  ShieldCheck,
  Bot,
  Database,
  Code2,
  Mic,
  MessageSquareText,
  Presentation,
  ShoppingBag,
  HeartPulse,
  Landmark,
  ShoppingCart,
  Factory,
  Truck,
  GraduationCap,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  COMPANY_MENU,
  SERVICES_DATA,
  PRODUCTS_DATA,
  INDUSTRIES_DATA,
} from '../data/cloudrData';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  onOpenQuote: () => void;
  onOpenSearch: () => void;
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
}

const iconMap = {
  Building2,
  Users,
  Layers,
  Handshake,
  Cloud,
  ShieldCheck,
  Bot,
  Database,
  Code2,
  Mic,
  MessageSquareText,
  Presentation,
  ShoppingBag,
  HeartPulse,
  Landmark,
  ShoppingCart,
  Factory,
  Truck,
  GraduationCap,
};

type MenuKey = 'company' | 'services' | 'products' | 'industries' | null;

export const Navbar: React.FC<NavbarProps> = ({
  onOpenQuote,
  onOpenSearch,
  darkMode,
  setDarkMode,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState<MenuKey>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<MenuKey>(null);
  const location = useLocation();

  const isHomePage = location.pathname === '/';
  const showLogo = scrolled || !isHomePage;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setActiveMenu(null);
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const navItemClass = (active: boolean) =>
    `flex items-center gap-1 py-2 text-[13px] font-semibold tracking-tight transition-colors whitespace-nowrap ${
      active
        ? 'text-[#1D54A6] dark:text-sky-300'
        : 'text-slate-700 dark:text-slate-200 hover:text-[#0B1D36] dark:hover:text-sky-300'
    }`;

  return (
    <header
      onMouseLeave={() => setActiveMenu(null)}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] bg-white/95 dark:bg-[#0B1D36]/95 backdrop-blur-md border-b ${
        scrolled
          ? 'border-slate-200/90 dark:border-slate-800 shadow-sm py-3.5'
          : 'border-slate-200/60 dark:border-slate-800/70 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between lg:grid lg:grid-cols-[1fr_auto_1fr] gap-4">
        {/* Left Slot: Mobile Logo + Desktop Morphing Logo */}
        <div className="flex items-center justify-start min-w-0">
          <Link
            to="/"
            className="lg:hidden flex items-center gap-2 group shrink-0"
            aria-label="Zion Logic Global Systems Home"
          >
            <BrandLogo variant={darkMode ? 'light' : 'dark'} heightClass="h-5 sm:h-6" />
          </Link>

          <div
            className={`hidden lg:flex items-center overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] shrink-0 ${
              showLogo
                ? 'max-w-[260px] opacity-100 translate-y-0'
                : 'max-w-0 opacity-0 -translate-y-2 pointer-events-none'
            }`}
          >
            <Link
              to="/"
              className="flex items-center shrink-0 py-1"
              aria-label="Zion Logic Global Systems Home"
              tabIndex={showLogo ? 0 : -1}
            >
              <BrandLogo variant={darkMode ? 'light' : 'dark'} heightClass="h-5 xl:h-[22px]" />
            </Link>
          </div>
        </div>

        {/* Center Slot: Navigation Links (always dead-center on desktop) */}
        <nav className="hidden lg:flex items-center justify-center gap-7 shrink-0">
          <div onMouseEnter={() => setActiveMenu('company')}>
            <button
              onClick={() => setActiveMenu(activeMenu === 'company' ? null : 'company')}
              className={navItemClass(activeMenu === 'company' || location.pathname.startsWith('/company'))}
            >
              <span>Company</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${activeMenu === 'company' ? 'rotate-180' : ''}`} />
            </button>
          </div>

          <div onMouseEnter={() => setActiveMenu('services')}>
            <button
              onClick={() => setActiveMenu(activeMenu === 'services' ? null : 'services')}
              className={navItemClass(activeMenu === 'services' || location.pathname.startsWith('/services'))}
            >
              <span>Services</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${activeMenu === 'services' ? 'rotate-180' : ''}`} />
            </button>
          </div>

          <div onMouseEnter={() => setActiveMenu('products')}>
            <button
              onClick={() => setActiveMenu(activeMenu === 'products' ? null : 'products')}
              className={navItemClass(activeMenu === 'products' || location.pathname.startsWith('/products'))}
            >
              <span>Products</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${activeMenu === 'products' ? 'rotate-180' : ''}`} />
            </button>
          </div>

          <div onMouseEnter={() => setActiveMenu('industries')}>
            <button
              onClick={() => setActiveMenu(activeMenu === 'industries' ? null : 'industries')}
              className={navItemClass(activeMenu === 'industries' || location.pathname.startsWith('/industries'))}
            >
              <span>Industries</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${activeMenu === 'industries' ? 'rotate-180' : ''}`} />
            </button>
          </div>

          <Link
            to="/projects"
            onMouseEnter={() => setActiveMenu(null)}
            className={navItemClass(location.pathname.startsWith('/projects'))}
          >
            <span>Projects</span>
          </Link>
        </nav>

        {/* Right Actions — Minimalist editorial controls */}
        <div className="flex items-center justify-end gap-2 sm:gap-2.5 shrink-0">
          <button
            onClick={onOpenSearch}
            className="p-2 rounded-full text-slate-600 dark:text-slate-300 hover:text-[#0B1D36] dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            aria-label="Search site"
          >
            <Search className="w-4 h-4" />
          </button>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-full text-slate-600 dark:text-slate-300 hover:text-[#0B1D36] dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            aria-label="Toggle Theme"
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-300" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            onClick={onOpenQuote}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-[#112847] hover:bg-[#0B1D36] dark:hover:bg-[#38BDF8] text-[#0B1D36] dark:text-white hover:text-white dark:hover:text-[#061326] border border-slate-300 dark:border-slate-700 hover:border-[#0B1D36] dark:hover:border-[#38BDF8] font-semibold text-xs tracking-tight transition-all duration-300 group whitespace-nowrap"
          >
            <span>Let's talk</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl border text-slate-800 dark:text-white border-slate-200 dark:border-slate-700"
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Desktop Mega-Menus */}
      <AnimatePresence>
        {activeMenu && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.18 }}
            className="hidden lg:block absolute top-full left-0 right-0 pt-2 px-4 sm:px-6 lg:px-8"
          >
            <div className="max-w-7xl mx-auto bg-white dark:bg-[#0B1D36] rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-700/80 p-8">
              {activeMenu === 'company' && (
                <div className="grid grid-cols-4 gap-6">
                  {COMPANY_MENU.map((item) => {
                    const Icon = iconMap[item.icon];
                    return (
                      <Link
                        key={item.slug}
                        to={item.path}
                        className="p-5 rounded-2xl bg-[#F4F7FB] dark:bg-[#112847] border border-slate-200/80 dark:border-slate-700/60 hover:border-[#1D54A6] dark:hover:border-sky-400 transition-all group"
                      >
                        <div className="w-10 h-10 rounded-xl bg-white dark:bg-[#17365E] text-[#1D54A6] dark:text-sky-300 flex items-center justify-center mb-4 shadow-sm group-hover:bg-[#1D54A6] group-hover:text-white transition-colors">
                          <Icon className="w-5 h-5" />
                        </div>
                        <h4 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-[#1D54A6] dark:group-hover:text-sky-300">
                          {item.name}
                        </h4>
                        <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
                          {item.description}
                        </p>
                      </Link>
                    );
                  })}
                </div>
              )}

              {activeMenu === 'services' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-3 gap-5">
                    {SERVICES_DATA.map((service) => {
                      const Icon = iconMap[service.icon];
                      return (
                        <Link
                          key={service.slug}
                          to={`/services/${service.slug}`}
                          className="flex items-start gap-4 p-4 rounded-2xl bg-[#F4F7FB] dark:bg-[#112847] border border-slate-200/80 dark:border-slate-700/60 hover:border-[#1D54A6] dark:hover:border-sky-400 transition-all group"
                        >
                          <div className="w-10 h-10 rounded-xl bg-white dark:bg-[#17365E] text-[#1D54A6] dark:text-sky-300 flex items-center justify-center shrink-0 shadow-sm group-hover:bg-[#1D54A6] group-hover:text-white transition-colors">
                            <Icon className="w-5 h-5" />
                          </div>
                          <div>
                            <h4 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-[#1D54A6] dark:group-hover:text-sky-300">
                              {service.title}
                            </h4>
                            <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                              {service.shortDesc}
                            </p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                  <div className="pt-4 border-t border-slate-200 dark:border-slate-700/70 flex items-center justify-between">
                    <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                      End-to-end engineering, modernization & 24/7 operations
                    </span>
                    <Link
                      to="/services"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1D54A6] dark:text-sky-300 hover:underline"
                    >
                      <span>View All Services Overview</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              )}

              {activeMenu === 'products' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-4 gap-4">
                    {PRODUCTS_DATA.map((product) => {
                      const Icon = iconMap[product.icon];
                      return (
                        <Link
                          key={product.slug}
                          to={`/products/${product.slug}`}
                          className="flex items-start gap-3 p-4 rounded-2xl bg-[#F4F7FB] dark:bg-[#112847] border border-slate-200/80 dark:border-slate-700/60 hover:border-[#1D54A6] dark:hover:border-sky-400 transition-all group"
                        >
                          <div className="w-9 h-9 rounded-xl bg-white dark:bg-[#17365E] text-[#1D54A6] dark:text-sky-300 flex items-center justify-center shrink-0 shadow-sm group-hover:bg-[#1D54A6] group-hover:text-white transition-colors">
                            <Icon className="w-4 h-4" />
                          </div>
                          <div>
                            <h4 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-[#1D54A6] dark:group-hover:text-sky-300">
                              {product.name}
                            </h4>
                            <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 line-clamp-2 leading-relaxed">
                              {product.shortDesc}
                            </p>
                          </div>
                        </Link>
                      );
                    })}

                    {/* Matching View All Products card (mirrors Industries mega-menu) */}
                    <Link
                      to="/products"
                      className="col-span-2 flex flex-col justify-between p-4 rounded-2xl bg-gradient-to-br from-[#0B1D36] to-[#1D54A6] text-white group"
                    >
                      <span className="text-[11px] font-mono uppercase tracking-wider text-sky-200">
                        Intelligence, put to work
                      </span>
                      <div className="flex items-center justify-between mt-3">
                        <span className="text-sm font-bold">View All Products</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </Link>
                  </div>
                </div>
              )}

              {activeMenu === 'industries' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-4 gap-4">
                    {INDUSTRIES_DATA.map((industry) => {
                      const Icon = iconMap[industry.icon];
                      return (
                        <Link
                          key={industry.slug}
                          to={`/industries/${industry.slug}`}
                          className="flex items-start gap-3 p-4 rounded-2xl bg-[#F4F7FB] dark:bg-[#112847] border border-slate-200/80 dark:border-slate-700/60 hover:border-[#1D54A6] dark:hover:border-sky-400 transition-all group"
                        >
                          <div className="w-9 h-9 rounded-xl bg-white dark:bg-[#17365E] text-[#1D54A6] dark:text-sky-300 flex items-center justify-center shrink-0 shadow-sm group-hover:bg-[#1D54A6] group-hover:text-white transition-colors">
                            <Icon className="w-4 h-4" />
                          </div>
                          <div>
                            <h4 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-[#1D54A6] dark:group-hover:text-sky-300">
                              {industry.name}
                            </h4>
                            <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 line-clamp-2 leading-relaxed">
                              {industry.shortDesc}
                            </p>
                          </div>
                        </Link>
                      );
                    })}
                    <Link
                      to="/industries"
                      className="flex flex-col justify-between p-4 rounded-2xl bg-gradient-to-br from-[#0B1D36] to-[#1D54A6] text-white group"
                    >
                      <span className="text-[11px] font-mono uppercase tracking-wider text-sky-200">
                        Built for your world
                      </span>
                      <div className="flex items-center justify-between mt-3">
                        <span className="text-sm font-bold">View All Industries</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Drawer with Expandable Mega-Menu Hierarchy */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white dark:bg-[#0B1D36] border-b border-slate-200 dark:border-slate-800 px-6 py-6 space-y-3 shadow-xl max-h-[82vh] overflow-y-auto"
          >
            {[
              {
                key: 'company' as MenuKey,
                label: 'Company',
                items: COMPANY_MENU.map((i) => ({ label: i.name, to: i.path })),
              },
              {
                key: 'services' as MenuKey,
                label: 'Services',
                items: [
                  ...SERVICES_DATA.map((s) => ({ label: s.title, to: `/services/${s.slug}` })),
                  { label: 'View All Services Overview', to: '/services' },
                ],
              },
              {
                key: 'products' as MenuKey,
                label: 'Products',
                items: [
                  ...PRODUCTS_DATA.map((p) => ({ label: p.name, to: `/products/${p.slug}` })),
                  { label: 'View All Products Hub', to: '/products' },
                ],
              },
              {
                key: 'industries' as MenuKey,
                label: 'Industries',
                items: [
                  ...INDUSTRIES_DATA.map((ind) => ({ label: ind.name, to: `/industries/${ind.slug}` })),
                  { label: 'View All Industries', to: '/industries' },
                ],
              },
            ].map((group) => (
              <div key={group.key} className="border-b border-slate-100 dark:border-slate-800 pb-2">
                <button
                  onClick={() => setMobileExpanded(mobileExpanded === group.key ? null : group.key)}
                  className="w-full flex items-center justify-between py-2 font-bold text-sm text-slate-900 dark:text-white"
                >
                  <span>{group.label}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-500 transition-transform ${
                      mobileExpanded === group.key ? 'rotate-180 text-[#1D54A6]' : ''
                    }`}
                  />
                </button>
                {mobileExpanded === group.key && (
                  <div className="pl-3 pt-1 pb-2 space-y-2">
                    {group.items.map((sub) => (
                      <Link
                        key={sub.to}
                        to={sub.to}
                        className="block text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-[#1D54A6] dark:hover:text-sky-300 py-1"
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}

            <div className="border-b border-slate-100 dark:border-slate-800 pb-2">
              <Link
                to="/projects"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 font-bold text-sm text-slate-900 dark:text-white hover:text-[#1D54A6] dark:hover:text-sky-300"
              >
                Projects
              </Link>
            </div>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenQuote();
              }}
              className="w-full mt-3 py-3 rounded-full bg-gradient-to-r from-[#18458B] to-[#2563EB] text-white font-bold text-xs shadow-md flex items-center justify-center gap-2"
            >
              <span>Let's talk</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
