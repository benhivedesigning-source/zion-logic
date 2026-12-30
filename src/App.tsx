import React, { useState, useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Portfolio } from './components/Portfolio';
import { IndustriesPreview } from './components/IndustriesPreview';
import { HowWeWork } from './components/HowWeWork';
import { Testimonials } from './components/Testimonials';
import { StatsStrip } from './components/StatsStrip';
import { PartnerMarquee } from './components/PartnerMarquee';
import { Team } from './components/Team';
import { FAQ } from './components/FAQ';
import { CtaBanner } from './components/CtaBanner';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';
import { QuoteModal } from './components/QuoteModal';
import { SearchModal } from './components/SearchModal';
import { CompanyPage } from './pages/CompanyPage';
import { ServicesPage } from './pages/ServicesPage';
import { ProductsPage } from './pages/ProductsPage';
import { IndustriesPage } from './pages/IndustriesPage';
import { BlogsPage } from './pages/BlogsPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { HopCredShowcase } from './components/HopCredShowcase';
import { ScrollProgressRail } from './components/ParallaxPrimitives';
import contactHqImg from './assets/images/company_hq_vibrant_1798624386945.jpg';
import contactOpsImg from './assets/images/leadership_summit_stage_1798624660547.jpg';

const HomePage: React.FC<{ onOpenQuote: () => void }> = ({ onOpenQuote }) => (
  <>
    <ScrollProgressRail />
    <Hero onOpenQuote={onOpenQuote} />
    <WhyChooseUs />
    <HopCredShowcase onOpenQuote={onOpenQuote} />
    <Services onOpenQuote={onOpenQuote} />
    <Portfolio onOpenQuote={onOpenQuote} />
    <IndustriesPreview />
    <HowWeWork />
    <Testimonials />
    <StatsStrip />
    <PartnerMarquee />
    <Team />
    <FAQ />
    <CtaBanner onOpenQuote={onOpenQuote} />
    <Contact />
  </>
);

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.replace('#', '');
      const el = document.getElementById(targetId);
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname, location.hash]);

  return (
    <div className={`min-h-screen ${darkMode ? 'dark bg-[#0B1D36] text-slate-100' : 'bg-white text-slate-900'} transition-colors duration-300`}>
      <Navbar
        onOpenQuote={() => setQuoteModalOpen(true)}
        onOpenSearch={() => setSearchModalOpen(true)}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />
      
      <main>
        <Routes>
          <Route path="/" element={<HomePage onOpenQuote={() => setQuoteModalOpen(true)} />} />
          <Route path="/company" element={<CompanyPage onOpenQuote={() => setQuoteModalOpen(true)} />} />
          <Route path="/company/:slug" element={<CompanyPage onOpenQuote={() => setQuoteModalOpen(true)} />} />
          <Route path="/services" element={<ServicesPage onOpenQuote={() => setQuoteModalOpen(true)} />} />
          <Route path="/services/:slug" element={<ServicesPage onOpenQuote={() => setQuoteModalOpen(true)} />} />
          <Route path="/products" element={<ProductsPage onOpenQuote={() => setQuoteModalOpen(true)} />} />
          <Route path="/products/:slug" element={<ProductsPage onOpenQuote={() => setQuoteModalOpen(true)} />} />
          <Route path="/projects" element={<ProjectsPage onOpenQuote={() => setQuoteModalOpen(true)} />} />
          <Route path="/industries" element={<IndustriesPage onOpenQuote={() => setQuoteModalOpen(true)} />} />
          <Route path="/industries/:slug" element={<IndustriesPage onOpenQuote={() => setQuoteModalOpen(true)} />} />
          <Route path="/blogs" element={<BlogsPage mode="list" />} />
          <Route path="/blogs/article/:slug" element={<BlogsPage mode="article" />} />
          <Route path="/blogs/:category" element={<BlogsPage mode="list" />} />
          <Route
            path="/contact"
            element={
              <div className="pt-28 bg-[#F4F7FB] dark:bg-[#0B1D36] transition-colors duration-300">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-6">
                  <div className="bg-gradient-to-br from-[#0B1D36] via-[#122C4F] to-[#1B3D68] rounded-[2rem] overflow-hidden text-white shadow-2xl grid grid-cols-1 lg:grid-cols-12">
                    <div className="lg:col-span-6 p-9 sm:p-12 space-y-4 flex flex-col justify-center">
                      <span className="text-xs font-mono uppercase tracking-[0.18em] text-sky-300 font-bold">
                        Connect With Zion Logic
                      </span>
                      <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-balance">
                        Start a conversation with our engineering leaders.
                      </h1>
                      <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
                        Whether you are planning a multi-cloud migration, launching governed AI workflows, or scaling 24/7 managed operations, our specialists are ready to help.
                      </p>
                    </div>
                    <div className="lg:col-span-6 grid grid-cols-2 min-h-[240px]">
                      <div className="relative overflow-hidden bg-[#0B1D36]">
                        <img
                          src={contactHqImg}
                          alt="Zion Logic headquarters architecture"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="relative overflow-hidden bg-[#0B1D36]">
                        <img
                          src={contactOpsImg}
                          alt="Global 24/7 enterprise operations center"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <Contact />
              </div>
            }
          />
          <Route path="*" element={<HomePage onOpenQuote={() => setQuoteModalOpen(true)} />} />
        </Routes>
      </main>

      <Footer />
      <ScrollToTop />

      <QuoteModal
        isOpen={quoteModalOpen}
        onClose={() => setQuoteModalOpen(false)}
      />
      <SearchModal
        isOpen={searchModalOpen}
        onClose={() => setSearchModalOpen(false)}
      />
    </div>
  );
}
