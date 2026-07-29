import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Sparkles, 
  MessageSquare, 
  Mail, 
  Phone, 
  MapPin, 
  Globe, 
  ArrowUpRight, 
  ShieldCheck, 
  Heart,
  ChevronRight
} from 'lucide-react';
import { COMPANY_INFO, PRODUCTS_DATA, SERVICES_DATA } from '../data/mockData';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#07090e] border-t border-white/10 text-gray-400 relative overflow-hidden pt-16 pb-12">
      {/* Glow ambient background elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          
          {/* Company Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-cyan-400 p-0.5 shadow-lg shadow-indigo-500/30">
                <div className="w-full h-full bg-[#0a0d14] rounded-[10px] flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-indigo-400" />
                </div>
              </div>
              <span className="font-bold text-xl tracking-tight text-white">
                NEXT<span className="gradient-text font-black">GEN</span> Suite
              </span>
            </Link>
            
            <p className="text-sm text-gray-400 leading-relaxed max-w-md">
              {COMPANY_INFO.tagline}. We empower sales teams with shareable direct deep links to qualified leads over WhatsApp, boosting conversion rates and closing deals faster.
            </p>

            <div className="flex flex-col space-y-2 pt-2 text-xs text-gray-300">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-indigo-400 shrink-0" />
                <span>{COMPANY_INFO.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{COMPANY_INFO.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>{COMPANY_INFO.email}</span>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent("Hi NextGen, I would like to inquire about your product suite.")}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold px-4 py-2 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 hover:bg-emerald-500/25 transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                Direct WhatsApp Sales Line
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Development Services */}
          <div>
            <h4 className="text-white text-sm font-semibold uppercase tracking-wider mb-4 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
              Development Services
            </h4>
            <ul className="space-y-2.5 text-xs">
              {SERVICES_DATA.map(s => (
                <li key={s.id}>
                  <Link 
                    to={`/services/${s.slug}`} 
                    className="hover:text-indigo-400 transition-colors inline-flex items-center gap-1 group"
                  >
                    <ChevronRight className="w-3 h-3 text-gray-600 group-hover:text-indigo-400 transition-colors" />
                    {s.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/services" className="text-indigo-400 hover:text-indigo-300 font-semibold pt-1 inline-block">
                  View Service Packages →
                </Link>
              </li>
            </ul>
          </div>

          {/* Products (Part 1) */}
          <div>
            <h4 className="text-white text-sm font-semibold uppercase tracking-wider mb-4 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-cyan-500"></span>
              Featured "Next" Products
            </h4>
            <ul className="space-y-2 text-xs">
              {PRODUCTS_DATA.slice(0, 6).map(p => (
                <li key={p.id}>
                  <Link 
                    to={`/products/${p.slug}`} 
                    className="hover:text-cyan-300 transition-colors flex items-center justify-between group"
                  >
                    <span className="group-hover:translate-x-1 transition-transform">{p.name}</span>
                    <span className="text-[10px] text-gray-500 font-mono">{p.category}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products (Part 2) & Quick Links */}
          <div>
            <h4 className="text-white text-sm font-semibold uppercase tracking-wider mb-4 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-purple-500"></span>
              Vertical Solutions
            </h4>
            <ul className="space-y-2 text-xs">
              {PRODUCTS_DATA.slice(6, 11).map(p => (
                <li key={p.id}>
                  <Link 
                    to={`/products/${p.slug}`} 
                    className="hover:text-purple-300 transition-colors flex items-center justify-between group"
                  >
                    <span className="group-hover:translate-x-1 transition-transform">{p.name}</span>
                    <span className="text-[10px] text-gray-500 font-mono">₹{p.pricing.monthly}/m</span>
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <Link to="/pricing" className="text-cyan-400 hover:text-cyan-300 font-semibold inline-block">
                  Master Pricing Grid →
                </Link>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-gray-500 gap-4">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>© {new Date().getFullYear()} NextGen Software Solutions. All rights reserved.</span>
          </div>

          <div className="flex items-center gap-6">
            <Link to="/admin/dashboard" className="hover:text-indigo-400 transition-colors">
              Internal Admin Dashboard
            </Link>
            <Link to="/contact" className="hover:text-indigo-400 transition-colors">
              Request Demo
            </Link>
            <span className="text-gray-600">|</span>
            <span className="text-gray-400 flex items-center gap-1">
              Made with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> for Sales Growth
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
