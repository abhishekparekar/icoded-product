import React from 'react';
import { Link } from 'react-router-dom';
import { SERVICES_DATA } from '../data/mockData';
import { ArrowRight, CheckCircle2, Globe, Smartphone, Code, Sparkles } from 'lucide-react';

export const ServicesPage: React.FC = () => {
  return (
    <div className="min-h-screen text-gray-100 pt-28 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 uppercase tracking-wider inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            Software Development Services
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
            Tailored Engineering & Digital Craftsmanship
          </h1>
          <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
            Choose from our 3 core software services. Each service is available in structured <strong>Basic</strong>, <strong>Standard</strong>, and <strong>Premium</strong> tiers to match your project scope and budget.
          </p>
        </div>

        {/* Services List Grid */}
        <div className="grid grid-cols-1 gap-12">
          {SERVICES_DATA.map((service, index) => (
            <div
              key={service.id}
              className="glass-panel rounded-3xl p-8 sm:p-10 border border-white/10 relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              <div className="lg:col-span-7 space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-600/20 border border-indigo-500/40 flex items-center justify-center text-indigo-400 font-bold">
                    {service.id === 'website-development' && <Globe className="w-6 h-6" />}
                    {service.id === 'android-app-development' && <Smartphone className="w-6 h-6" />}
                    {service.id === 'custom-software-development' && <Code className="w-6 h-6" />}
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                      {service.badge}
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
                      {service.name}
                    </h2>
                  </div>
                </div>

                <p className="text-sm text-gray-300 leading-relaxed">
                  {service.fullDescription}
                </p>

                <div className="space-y-2">
                  <div className="text-xs font-semibold uppercase text-gray-400 tracking-wider">
                    Core Deliverables Highlights:
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-gray-300">
                    {service.deliverablesSummary.map((del, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{del}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap gap-2">
                  {service.techStack.map((tech) => (
                    <span key={tech} className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-gray-300">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="pt-4">
                  <Link
                    to={`/services/${service.slug}`}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold uppercase tracking-wider shadow-lg shadow-indigo-600/30 transition-all"
                  >
                    View Packages & Process Timeline
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              {/* Tiers summary card */}
              <div className="lg:col-span-5 bg-black/40 border border-white/10 rounded-2xl p-6 space-y-4">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider pb-2 border-b border-white/10">
                  Package Pricing Summary
                </h3>

                <div className="space-y-3">
                  {service.tiers.map((t) => (
                    <div
                      key={t.name}
                      className={`p-3.5 rounded-xl border transition-all ${
                        t.isPopular
                          ? 'bg-indigo-600/20 border-indigo-500/40 text-white'
                          : 'bg-white/5 border-white/10 text-gray-300'
                      }`}
                    >
                      <div className="flex items-center justify-between font-bold text-xs">
                        <span className="flex items-center gap-2">
                          {t.name} Tier
                          {t.isPopular && (
                            <span className="text-[9px] bg-indigo-500 text-white px-1.5 py-0.5 rounded font-semibold">
                              POPULAR
                            </span>
                          )}
                        </span>
                        <span className="font-mono text-sm text-cyan-300">
                          ₹{t.price.toLocaleString()}
                        </span>
                      </div>
                      <div className="text-[11px] text-gray-400 mt-1 line-clamp-1">
                        {t.description} ({t.deliveryTime})
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};
