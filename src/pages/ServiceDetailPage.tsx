import React, { useState } from 'react';
import { useParams, Link, useSearchParams } from 'react-router-dom';
import { SERVICES_DATA } from '../data/mockData';
import { 
  CheckCircle2, 
  ArrowRight, 
  Globe, 
  Smartphone, 
  Code, 
  Clock, 
  ShieldCheck, 
  Terminal, 
  Layers,
  Sparkles,
  ChevronRight
} from 'lucide-react';
import { ShareableLinkHelper } from '../components/ShareableLinkHelper';
import { LeadFormSection } from '../components/LeadFormSection';
import { FloatingWhatsApp } from '../components/FloatingWhatsApp';

export const ServiceDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [searchParams] = useSearchParams();
  const selectedPlanQuery = searchParams.get('plan') || 'standard';

  const service = SERVICES_DATA.find(s => s.slug === slug) || SERVICES_DATA[0];
  const [activeTier, setActiveTier] = useState<string>(selectedPlanQuery);

  return (
    <div className="min-h-screen text-gray-100 pt-28 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Breadcrumb Navigation */}
        <div className="flex items-center gap-2 text-xs text-gray-400">
          <Link to="/" className="hover:text-white">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <Link to="/services" className="hover:text-white">Services</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-indigo-400 font-semibold">{service.name}</span>
        </div>

        {/* 1. HERO SECTION */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 uppercase tracking-wider inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              {service.badge}
            </span>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
              {service.name}
            </h1>

            <p className="text-base text-gray-300 leading-relaxed">
              {service.fullDescription}
            </p>

            {/* Tech Badges */}
            <div className="space-y-2 pt-2">
              <div className="text-xs text-gray-400 font-semibold uppercase tracking-wider">
                Engineered with Modern Tech Stack:
              </div>
              <div className="flex flex-wrap gap-2">
                {service.techStack.map(t => (
                  <span key={t} className="text-xs font-mono px-3 py-1 rounded-xl bg-white/5 border border-white/15 text-indigo-300">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 flex items-center gap-4">
              <a
                href="#pricing-tiers"
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-indigo-600/30 hover:opacity-95 transition-all"
              >
                View Basic / Standard / Premium Tiers
              </a>
              <a
                href="#enquiry-form"
                className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-wider border border-white/15 transition-all"
              >
                Request Custom Quote
              </a>
            </div>
          </div>

          {/* Service Interactive Visual Mockup */}
          <div className="lg:col-span-5">
            <div className="glass-panel rounded-3xl p-6 border border-white/15 shadow-2xl relative overflow-hidden">
              
              {service.id === 'website-development' && (
                <div className="bg-[#0b0f19] border border-white/10 rounded-2xl overflow-hidden font-mono text-xs shadow-2xl">
                  <div className="bg-white/10 px-4 py-2 flex items-center gap-2 border-b border-white/10">
                    <span className="w-3 h-3 rounded-full bg-rose-500"></span>
                    <span className="w-3 h-3 rounded-full bg-amber-500"></span>
                    <span className="w-3 h-3 rounded-full bg-emerald-500"></span>
                    <span className="text-[11px] text-gray-400 ml-2">https://yourcompany.com</span>
                  </div>
                  <div className="p-6 space-y-4 text-gray-300">
                    <div className="h-6 w-3/4 bg-indigo-500/30 rounded animate-pulse"></div>
                    <div className="h-4 w-full bg-white/10 rounded"></div>
                    <div className="h-4 w-5/6 bg-white/10 rounded"></div>
                    <div className="grid grid-cols-3 gap-2 pt-4">
                      <div className="h-20 bg-indigo-600/20 rounded-xl border border-indigo-500/30 p-2 text-[10px] text-indigo-300">
                        ⚡ 100/100 Lighthouse
                      </div>
                      <div className="h-20 bg-cyan-600/20 rounded-xl border border-cyan-500/30 p-2 text-[10px] text-cyan-300">
                        📱 Responsive Grid
                      </div>
                      <div className="h-20 bg-purple-600/20 rounded-xl border border-purple-500/30 p-2 text-[10px] text-purple-300">
                        🔒 SSL & SEO Ready
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {service.id === 'android-app-development' && (
                <div className="max-w-[260px] mx-auto bg-black border-4 border-slate-700 rounded-[36px] p-4 shadow-2xl space-y-4">
                  <div className="w-20 h-4 bg-slate-800 rounded-full mx-auto"></div>
                  <div className="bg-gradient-to-b from-indigo-900/60 to-slate-900 p-4 rounded-2xl border border-indigo-500/30 space-y-3">
                    <div className="text-[11px] font-bold text-white flex items-center justify-between">
                      <span>Android App Console</span>
                      <span className="text-emerald-400 text-[9px]">ACTIVE</span>
                    </div>
                    <div className="h-24 bg-white/5 rounded-xl border border-white/10 p-2 text-[10px] text-gray-300">
                      Firebase Messaging FCM Live...<br />
                      Biometric Auth Verified.<br />
                      Play Store Bundle API Ready.
                    </div>
                    <button className="w-full py-2 bg-indigo-600 text-white rounded-xl text-xs font-bold shadow">
                      Launch Demo APK
                    </button>
                  </div>
                </div>
              )}

              {service.id === 'custom-software-development' && (
                <div className="bg-black/80 border border-emerald-500/40 rounded-2xl p-4 font-mono text-xs text-emerald-400 space-y-2 shadow-2xl">
                  <div className="flex items-center gap-2 border-b border-emerald-500/30 pb-2 text-gray-400">
                    <Terminal className="w-4 h-4 text-emerald-400" />
                    <span>NextGen Enterprise Architecture</span>
                  </div>
                  <div>$ init microservice --cluster=k8s</div>
                  <div>&gt; Connecting PostgreSQL DB Pool... [OK]</div>
                  <div>&gt; Loading Custom ERP Modules... [OK]</div>
                  <div>&gt; RBAC Security Audit... [PASSED]</div>
                  <div className="text-cyan-300 pt-2">&gt; Enterprise System Ready for Deployment</div>
                </div>
              )}

            </div>
          </div>
        </div>


        {/* 2. SALES SHAREABLE LINK HELPER */}
        <ShareableLinkHelper
          itemType="service"
          itemName={service.name}
          itemSlug={service.slug}
          selectedPlan={activeTier}
        />


        {/* 3. PROCESS STEPS TIMELINE */}
        <div className="glass-panel rounded-3xl p-8 sm:p-10 border border-white/10 space-y-8">
          <div className="text-center space-y-2 max-w-xl mx-auto">
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 uppercase tracking-wider">
              Step-by-Step Delivery Roadmap
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              How We Build Your {service.name}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative">
            {service.processSteps.map((step) => (
              <div
                key={step.step}
                className="bg-white/5 border border-white/10 rounded-2xl p-5 space-y-3 relative group hover:border-indigo-500/40 transition-colors"
              >
                <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white font-mono font-bold flex items-center justify-center text-xs">
                  0{step.step}
                </div>
                <h3 className="text-sm font-bold text-white group-hover:text-indigo-300 transition-colors">
                  {step.title}
                </h3>
                <p className="text-xs text-gray-400 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>


        {/* 4. PACKAGE COMPARISON TABLE (BASIC / STANDARD / PREMIUM) */}
        <div id="pricing-tiers" className="space-y-6">
          <div className="text-center space-y-2">
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30 uppercase tracking-wider">
              Package Options
            </span>
            <h2 className="text-3xl font-extrabold text-white">
              Choose Your Package Tier
            </h2>
            <p className="text-xs text-gray-400">
              Clear, transparent one-time pricing with no hidden charges.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {service.tiers.map((tier) => (
              <div
                key={tier.name}
                className={`glass-panel rounded-3xl p-8 border relative flex flex-col justify-between transition-all ${
                  tier.name.toLowerCase() === activeTier.toLowerCase() || tier.isPopular
                    ? 'border-indigo-500/60 ring-2 ring-indigo-500/30 glow-indigo'
                    : 'border-white/10'
                }`}
              >
                {tier.isPopular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 text-[10px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full bg-gradient-to-r from-indigo-600 to-cyan-500 text-white shadow">
                    MOST POPULAR
                  </span>
                )}

                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-bold text-white">{tier.name} Tier</h3>
                    <p className="text-xs text-gray-400 mt-1">{tier.description}</p>
                  </div>

                  <div className="border-y border-white/10 py-4">
                    <div className="text-3xl font-extrabold text-white font-mono">
                      ₹{tier.price.toLocaleString()}
                    </div>
                    <div className="text-xs text-indigo-400 font-semibold mt-0.5 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      Delivery Timeline: {tier.deliveryTime}
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    <div className="text-xs font-bold uppercase text-gray-400 tracking-wider">
                      Included Deliverables:
                    </div>
                    {tier.deliverables.map((item, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-gray-300">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-8">
                  <button
                    onClick={() => {
                      setActiveTier(tier.name.toLowerCase());
                      const el = document.getElementById('enquiry-form');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className={`w-full py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all ${
                      tier.name.toLowerCase() === activeTier.toLowerCase()
                        ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                        : 'bg-white/10 hover:bg-white/20 text-white border border-white/15'
                    }`}
                  >
                    Select {tier.name} Tier & Quote
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>


        {/* 5. LEAD FORM SECTION */}
        <LeadFormSection
          source="service"
          refId={service.id}
          refName={service.name}
          refSlug={service.slug}
          defaultPlan={activeTier}
        />

      </div>

      <FloatingWhatsApp contextName={service.name} />
    </div>
  );
};
