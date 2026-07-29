import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  TrendingUp, 
  Users, 
  Smartphone, 
  Code, 
  Globe, 
  Zap, 
  Shield, 
  MessageSquare, 
  Star,
  Layers,
  ChevronDown,
  Filter,
  Search
} from 'lucide-react';
import { ThreeHeroCanvas } from '../components/ThreeHeroCanvas';
import { PRODUCTS_DATA, SERVICES_DATA, TESTIMONIALS_DATA, GENERAL_FAQS, COMPANY_INFO } from '../data/mockData';

export const HomePage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [searchTerm, setSearchTerm] = useState('');

  const categories = ['All', 'HR & Ops', 'Sales & Marketing', 'Education', 'Vertical SaaS', 'E-Commerce'];

  const filteredProducts = PRODUCTS_DATA.filter(p => {
    const matchesCat = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          p.tagline.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="min-h-screen text-gray-100 pt-24 pb-16">
      
      {/* 1. HERO SECTION WITH 3D CANVAS */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16 overflow-hidden">
        {/* Glow ambient background circles */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-indigo-600/20 via-purple-600/20 to-cyan-500/20 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-indigo-500/30 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping"></span>
              <span className="text-xs font-semibold text-indigo-300 tracking-wide uppercase">
                Sales-Enablement Ready Platform
              </span>
              <span className="text-xs text-gray-400">| 11 Products + 3 Services</span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] text-white">
              Empower Your Sales Team With <span className="gradient-text">Direct Deep Links</span> & Animated Showcase
            </h1>

            <p className="text-base sm:text-lg text-gray-300 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
              Send prospective leads straight to dedicated, animated detail pages over WhatsApp. Showcase our <strong>11 "Next" products</strong> or request custom <strong>Website, Mobile & Enterprise Software</strong> development.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <Link
                to="/products"
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-500 text-white font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-2xl shadow-indigo-600/40 hover:scale-105 active:scale-95 transition-all"
              >
                Explore 11 Products
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                to="/services"
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-2 backdrop-blur-md hover:border-indigo-400/50 transition-all"
              >
                Custom Dev Services
              </Link>
            </div>

            {/* Quick Feature Badges */}
            <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-gray-400">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Instant WhatsApp Share URLs</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Monthly / Yearly / One-Time Pricing</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Firestore Lead Capture</span>
              </div>
            </div>

          </div>

          {/* Right 3D Canvas Column */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            <div className="w-full relative glass-panel rounded-3xl p-4 border border-white/10 shadow-2xl glow-indigo">
              <div className="absolute top-4 left-4 z-20 bg-black/60 backdrop-blur-md px-3 py-1 rounded-lg border border-white/10 text-[11px] text-cyan-300 font-mono flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
                WebGL Three.js Canvas
              </div>
              <ThreeHeroCanvas />
              <div className="text-center pb-2 text-[11px] text-gray-400 italic">
                Interactive 3D shape — drag mouse to rotate mesh
              </div>
            </div>
          </div>

        </div>
      </section>


      {/* 2. STATS COUNTER SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-12">
        <div className="glass-panel rounded-3xl p-8 border border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-8 divide-y lg:divide-y-0 lg:divide-x divide-white/10 text-center">
          {COMPANY_INFO.stats.map((stat, idx) => (
            <div key={idx} className="pt-4 lg:pt-0 space-y-1">
              <div className="text-3xl sm:text-4xl font-extrabold text-white font-mono tracking-tight flex items-center justify-center">
                <span className="gradient-text">{stat.value}</span>
                <span className="text-indigo-400">{stat.suffix}</span>
              </div>
              <div className="text-xs text-gray-400 uppercase tracking-wider font-semibold">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>


      {/* 3. CORE SERVICES STRIP (3 CARDS) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center space-y-3 mb-12">
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 uppercase tracking-wider">
            Development Offerings
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Custom Software & Engineering Services
          </h2>
          <p className="text-sm text-gray-400 max-w-xl mx-auto">
            From static websites to native Android apps and multi-tenant ERPs, choose a package structured into Basic, Standard, and Premium tiers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SERVICES_DATA.map((svc) => (
            <div
              key={svc.id}
              className="glass-panel glass-panel-hover rounded-3xl p-8 border border-white/10 flex flex-col justify-between relative group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-600/20 border border-indigo-500/40 flex items-center justify-center text-indigo-400 group-hover:scale-110 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                    {svc.id === 'website-development' && <Globe className="w-6 h-6" />}
                    {svc.id === 'android-app-development' && <Smartphone className="w-6 h-6" />}
                    {svc.id === 'custom-software-development' && <Code className="w-6 h-6" />}
                  </div>
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white/5 text-gray-300 border border-white/10">
                    {svc.badge}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white group-hover:text-indigo-300 transition-colors">
                  {svc.name}
                </h3>

                <p className="text-xs text-gray-400 leading-relaxed">
                  {svc.shortDescription}
                </p>

                <div className="space-y-2 pt-2 border-t border-white/10">
                  <div className="text-[11px] font-semibold uppercase text-gray-400 tracking-wider">
                    Starting Package:
                  </div>
                  <div className="text-2xl font-extrabold text-white font-mono">
                    ₹{svc.tiers[0].price.toLocaleString()} <span className="text-xs text-gray-400 font-normal">/ {svc.tiers[0].period}</span>
                  </div>
                </div>

                <div className="space-y-1.5 text-xs text-gray-300">
                  {svc.deliverablesSummary.slice(0, 3).map((item, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6">
                <Link
                  to={`/services/${svc.slug}`}
                  className="w-full py-3 rounded-xl bg-white/5 hover:bg-indigo-600 text-white font-semibold text-xs flex items-center justify-center gap-2 border border-white/10 hover:border-indigo-500 transition-all group-hover:shadow-lg group-hover:shadow-indigo-600/30"
                >
                  Explore Tiers & Process
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>


      {/* 4. PRODUCTS CATALOG SHOWCASE (11 PRODUCTS WITH SEARCH/FILTER) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="space-y-2">
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 uppercase tracking-wider">
              Ready-Made Software Suite
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              11 "Next" Ready Product Solutions
            </h2>
            <p className="text-sm text-gray-400 max-w-xl">
              Each product features a shareable deep link (`/products/next-lead`) engineered for direct sales conversion via WhatsApp.
            </p>
          </div>

          {/* Search bar */}
          <div className="relative min-w-[280px]">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
            <input
              type="text"
              placeholder="Search product (e.g. CRM, HR, Rental)..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full bg-white/5 border border-white/15 rounded-2xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400"
            />
          </div>
        </div>

        {/* Filter Categories */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 scrollbar-none mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold shrink-0 transition-all ${
                selectedCategory === cat
                  ? 'bg-gradient-to-r from-indigo-600 to-cyan-500 text-white shadow-lg shadow-indigo-500/30'
                  : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 border border-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid of Products */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((prod) => (
            <div
              key={prod.id}
              className="glass-panel glass-panel-hover rounded-3xl p-6 border border-white/10 flex flex-col justify-between relative group"
            >
              <div className="space-y-4">
                
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center text-cyan-300 font-bold">
                    {prod.name.substring(4, 6)}
                  </div>
                  {prod.badge && (
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                      {prod.badge}
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors flex items-center justify-between">
                    {prod.name}
                    <span className="text-xs text-indigo-400 font-mono font-normal">
                      ₹{prod.pricing.monthly}/mo
                    </span>
                  </h3>
                  <div className="text-[11px] text-gray-400 font-medium">
                    Category: {prod.category}
                  </div>
                </div>

                <p className="text-xs text-gray-300 line-clamp-2 leading-relaxed">
                  {prod.tagline}
                </p>

                <div className="space-y-1.5 pt-2 border-t border-white/10 text-xs text-gray-400">
                  {prod.keyFeatures.slice(0, 2).map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                      <span className="truncate">{feat.title}</span>
                    </div>
                  ))}
                </div>

              </div>

              <div className="pt-6 flex items-center gap-2">
                <Link
                  to={`/products/${prod.slug}`}
                  className="flex-1 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs flex items-center justify-center gap-1.5 shadow-md shadow-indigo-600/30 transition-all"
                >
                  View Details & Pricing
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>

                <a
                  href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(`Hi, please share details for ${prod.name} (${window.location.origin}/products/${prod.slug})`)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-xl bg-emerald-600/20 hover:bg-emerald-600 text-emerald-400 hover:text-white border border-emerald-500/30 transition-colors"
                  title="Share/Chat on WhatsApp"
                >
                  <MessageSquare className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>

      </section>


      {/* 5. TESTIMONIALS MARQUEE / CARDS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center space-y-3 mb-12">
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30 uppercase tracking-wider">
            Verified Client Success
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Trusted by 450+ Growing Businesses
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {TESTIMONIALS_DATA.map((t) => (
            <div key={t.id} className="glass-panel rounded-3xl p-6 border border-white/10 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <span className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                  {t.productOrService}
                </span>
              </div>

              <p className="text-xs text-gray-300 italic leading-relaxed">
                "{t.quote}"
              </p>

              <div className="flex items-center gap-3 pt-2 border-t border-white/10">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-10 h-10 rounded-full object-cover border border-white/20"
                />
                <div>
                  <h4 className="text-xs font-bold text-white">{t.name}</h4>
                  <div className="text-[11px] text-gray-400">{t.role}, {t.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>


      {/* 6. GENERAL FAQS ACCORDION */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center space-y-3 mb-10">
          <h2 className="text-3xl font-extrabold text-white">Frequently Asked Questions</h2>
          <p className="text-xs text-gray-400">Everything you need to know about our product suite and WhatsApp sales links.</p>
        </div>

        <div className="space-y-4">
          {GENERAL_FAQS.map((faq, idx) => (
            <div
              key={idx}
              className="glass-panel rounded-2xl border border-white/10 overflow-hidden transition-all"
            >
              <button
                onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                className="w-full px-6 py-4 text-left flex items-center justify-between font-semibold text-sm text-white hover:text-indigo-300"
              >
                <span>{faq.question}</span>
                <ChevronDown className={`w-4 h-4 text-indigo-400 transition-transform ${activeFaq === idx ? 'rotate-180' : ''}`} />
              </button>

              {activeFaq === idx && (
                <div className="px-6 pb-5 text-xs text-gray-300 leading-relaxed border-t border-white/5 pt-3 animate-in fade-in duration-200">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>


      {/* 7. BOTTOM CALL TO ACTION BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="glass-panel rounded-3xl p-10 border border-indigo-500/30 text-center relative overflow-hidden glow-purple">
          <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>

          <div className="max-w-2xl mx-auto space-y-6 relative z-10">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Have a Custom Software Project in Mind?
            </h2>
            <p className="text-sm text-gray-300 leading-relaxed">
              Or want a live 1-on-1 demo for any of our 11 ready-made software products? Connect with our sales engineering team directly on WhatsApp.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <a
                href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent("Hi NextGen team, I'd like a custom quotation and live demo.")}`}
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-xl shadow-emerald-600/30 transition-all"
              >
                <MessageSquare className="w-4 h-4" />
                Chat Now on WhatsApp
              </a>

              <Link
                to="/contact"
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 border border-white/15 transition-all"
              >
                Fill Contact Form
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
