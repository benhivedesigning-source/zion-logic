import React from 'react';
import { Link } from 'react-router-dom';
import { Twitter, Facebook, Linkedin, Instagram, Phone, Mail } from 'lucide-react';
import {
  SERVICES_DATA,
  PRODUCTS_DATA,
  INDUSTRIES_DATA,
  CLOUDR_CONTACT,
} from '../data/cloudrData';
import { BrandLogo } from './BrandLogo';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gradient-to-br from-[#0B1D36] via-[#122C4F] to-[#0B1D36] text-slate-300 text-sm pt-20 pb-12 border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-16 border-b border-slate-700/50">
          
          {/* Column 1: Brand */}
          <div className="space-y-5 lg:col-span-1">
            <Link to="/" className="inline-flex items-center group" aria-label="Zion Logic Global Systems Home">
              <BrandLogo variant="light" heightClass="h-6" />
            </Link>
            <p className="text-slate-300 text-xs leading-relaxed">
              Cloud intelligence. Built for what's next. Connecting cloud, data, and AI to move global enterprises forward.
            </p>
            <div className="space-y-2 text-xs text-slate-300 font-medium pt-1">
              <a
                href={`mailto:${CLOUDR_CONTACT.email}`}
                className="flex items-start gap-2 hover:text-sky-300 transition-colors break-all"
              >
                <Mail className="w-3.5 h-3.5 text-sky-300 shrink-0 mt-0.5" />
                <span>{CLOUDR_CONTACT.email}</span>
              </a>
              <a
                href="tel:+18882700320"
                className="flex items-center gap-2 hover:text-sky-300 transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-sky-300 shrink-0" />
                <span>{CLOUDR_CONTACT.phone}</span>
              </a>
            </div>
          </div>

          {/* Column 2: COMPANY */}
          <div className="space-y-4">
            <h4 className="text-white font-bold text-xs font-mono uppercase tracking-widest">COMPANY</h4>
            <ul className="space-y-2.5 text-xs">
              <li><Link to="/company/about" className="hover:text-sky-300 transition-colors">About us</Link></li>
              <li><Link to="/company/about#careers" className="hover:text-sky-300 transition-colors">Careers</Link></li>
              <li><Link to="/company/leadership" className="hover:text-sky-300 transition-colors">Leadership</Link></li>
              <li><Link to="/company/expertise" className="hover:text-sky-300 transition-colors">Our Expertise</Link></li>
              <li><Link to="/company/partners" className="hover:text-sky-300 transition-colors">Partners</Link></li>
              <li><Link to="/projects" className="hover:text-sky-300 transition-colors">Projects</Link></li>
              <li><Link to="/contact" className="hover:text-sky-300 transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Column 3: PRODUCTS */}
          <div className="space-y-4">
            <h4 className="text-white font-bold text-xs font-mono uppercase tracking-widest">PRODUCTS</h4>
            <ul className="space-y-2.5 text-xs">
              {PRODUCTS_DATA.map((product) => (
                <li key={product.slug}>
                  <Link to={`/products/${product.slug}`} className="hover:text-sky-300 transition-colors">
                    {product.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: SERVICES */}
          <div className="space-y-4">
            <h4 className="text-white font-bold text-xs font-mono uppercase tracking-widest">SERVICES</h4>
            <ul className="space-y-2.5 text-xs">
              {SERVICES_DATA.map((service) => (
                <li key={service.slug}>
                  <Link to={`/services/${service.slug}`} className="hover:text-sky-300 transition-colors">
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5: INDUSTRIES */}
          <div className="space-y-4">
            <h4 className="text-white font-bold text-xs font-mono uppercase tracking-widest">INDUSTRIES</h4>
            <ul className="space-y-2.5 text-xs">
              {INDUSTRIES_DATA.map((ind) => (
                <li key={ind.slug}>
                  <Link to={`/industries/${ind.slug}`} className="hover:text-sky-300 transition-colors">
                    {ind.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col lg:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-400">
          <p>{CLOUDR_CONTACT.copyright}</p>
          <div className="flex flex-wrap items-center justify-center gap-5">
            <Link to="/company/about#privacy" className="hover:text-white transition-colors">Privacy</Link>
            <Link to="/company/about#terms" className="hover:text-white transition-colors">Terms</Link>
            <Link to="/company/about#cookies" className="hover:text-white transition-colors">Cookies</Link>
            <Link to="/company/about#cookie-preferences" className="hover:text-white transition-colors">Cookie Preferences</Link>
          </div>
          <div className="flex items-center gap-2.5">
            {[Twitter, Facebook, Linkedin, Instagram].map((Icon, idx) => (
              <a
                key={idx}
                href="#social"
                aria-label="Social link"
                className="w-8 h-8 rounded-full bg-[#132E52] border border-sky-400/20 flex items-center justify-center hover:bg-[#1D54A6] hover:text-white transition-all shadow-sm"
              >
                <Icon className="w-3.5 h-3.5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
