import React, { useState } from 'react';
import { useParams, Link, useSearchParams } from 'react-router-dom';
import { PRODUCTS_DATA, COMPANY_INFO } from '../data/mockData';
import { 
  CheckCircle2, 
  ArrowRight, 
  Sparkles, 
  MessageSquare, 
  ChevronRight, 
  Layers, 
  ShieldCheck, 
  Zap, 
  Check, 
  Image as ImageIcon,
  ExternalLink,
  Users,
  Maximize2,
  X
} from 'lucide-react';
import { ShareableLinkHelper } from '../components/ShareableLinkHelper';
import { LeadFormSection } from '../components/LeadFormSection';
import { FloatingWhatsApp } from '../components/FloatingWhatsApp';

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [searchParams] = useSearchParams();
  const planQuery = searchParams.get('plan') || 'yearly';

  const product = PRODUCTS_DATA.find(p => p.slug === slug) || PRODUCTS_DATA[0];

  const [pricingCycle, setPricingCycle] = useState<'monthly' | 'yearly' | 'oneTime'>(
    (planQuery as 'monthly' | 'yearly' | 'oneTime') || 'yearly'
  );
  const [activeImage, setActiveImage] = useState<string | null>(null);

  // Compute pricing
  const currentPrice = 
    pricingCycle === 'monthly' ? product.pricing.monthly :
    pricingCycle === 'yearly' ? product.pricing.yearly :
    product.pricing.oneTime;

  const cycleLabel = 
    pricingCycle === 'monthly' ? '/ month (billed monthly)' :
    pricingCycle === 'yearly' ? '/ year (billed annually - SAVE 20%)' :
    'one-time perpetual license';

  const relatedProducts = PRODUCTS_DATA.filter(p => p.id !== product.id).slice(0, 3);

  return (
    <div className="min-h-screen text-gray-100 pt-28 pb-16">
      
      {/* Dynamic SEO Meta Simulation */}
      <head>
        <title>{product.seoTitle}</title>
        <meta name="description" content={product.seoDescription} />
      </head>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 text-xs text-gray-400">
          <Link to="/" className="hover:text-white">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <Link to="/products" className="hover:text-white">Products</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-cyan-400 font-semibold">{product.name}</span>
        </div>

        {/* 1. HERO SECTION */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-3">
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 uppercase tracking-wider inline-flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                {product.category}
              </span>
              {product.badge && (
                <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 uppercase tracking-wider">
                  {product.badge}
                </span>
              )}
            </div>

            <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-tight">
              {product.name}
            </h1>

            <p className="text-lg sm:text-xl font-medium gradient-text leading-relaxed">
              {product.tagline}
            </p>

            <p className="text-sm text-gray-300 leading-relaxed">
              {product.fullDescription}
            </p>

            {/* Target Audience Badges */}
            <div className="space-y-2 pt-2">
              <div className="text-xs text-gray-400 font-semibold uppercase tracking-wider flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-indigo-400" />
                Built Specifically For:
              </div>
              <div className="flex flex-wrap gap-2">
                {product.targetAudience.map(ta => (
                  <span key={ta} className="text-xs px-3 py-1 rounded-xl bg-white/5 border border-white/10 text-gray-300 font-medium">
                    {ta}
                  </span>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <a
                href="#pricing-plans"
                className="px-8 py-4 rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-500 text-white font-bold text-xs uppercase tracking-wider shadow-xl shadow-indigo-600/30 hover:scale-105 transition-all"
              >
                View Plans & Pricing
              </a>
              <a
                href="#enquiry-form"
                className="px-8 py-4 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-wider border border-white/15 transition-all"
              >
                Request Live Sandbox Demo
              </a>
            </div>
          </div>

          {/* Hero Screenshot Showcase */}
          <div className="lg:col-span-5">
            <div className="glass-panel rounded-3xl p-4 border border-white/15 shadow-2xl relative group">
              <div className="relative rounded-2xl overflow-hidden aspect-video bg-black/60">
                <img
                  src={product.screenshots[0]?.url || 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80'}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 cursor-pointer"
                  onClick={() => setActiveImage(product.screenshots[0]?.url)}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-4">
                  <div className="text-xs font-semibold text-white flex items-center justify-between w-full">
                    <span>{product.screenshots[0]?.caption || `${product.name} Main Dashboard`}</span>
                    <button 
                      onClick={() => setActiveImage(product.screenshots[0]?.url)}
                      className="p-1.5 rounded-lg bg-black/60 text-cyan-300 hover:text-white"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>


        {/* 2. DIRECT SALES SHAREABLE LINK HELPER */}
        <ShareableLinkHelper
          itemType="product"
          itemName={product.name}
          itemSlug={product.slug}
          selectedPlan={pricingCycle}
        />


        {/* 3. KEY FEATURES GRID */}
        <div className="glass-panel rounded-3xl p-8 sm:p-10 border border-white/10 space-y-8">
          <div className="text-center space-y-2 max-w-xl mx-auto">
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 uppercase tracking-wider">
              Product Capability Matrix
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Key Features & Core Architecture
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {product.keyFeatures.map((feature, idx) => (
              <div
                key={idx}
                className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-3 hover:border-cyan-500/40 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-cyan-500/20 text-cyan-300 flex items-center justify-center font-bold">
                  <Zap className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-white">
                  {feature.title}
                </h3>
                <p className="text-xs text-gray-300 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-around gap-4 text-xs font-semibold text-gray-300">
            {product.highlights.map((h, i) => (
              <div key={i} className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>{h}</span>
              </div>
            ))}
          </div>
        </div>


        {/* 4. SCREENSHOTS GALLERY */}
        {product.screenshots.length > 1 && (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <ImageIcon className="w-5 h-5 text-indigo-400" />
              Interface Mockups & Screenshots
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {product.screenshots.map((screen, idx) => (
                <div
                  key={idx}
                  onClick={() => setActiveImage(screen.url)}
                  className="glass-panel rounded-2xl overflow-hidden border border-white/10 cursor-pointer group relative aspect-video"
                >
                  <img
                    src={screen.url}
                    alt={screen.caption}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-xs font-semibold text-white">
                    {screen.caption}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}


        {/* 5. PRICING PLANS (MONTHLY / YEARLY / ONE-TIME TOGGLE) */}
        <div id="pricing-plans" className="space-y-8 pt-4">
          <div className="text-center space-y-4 max-w-xl mx-auto">
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 uppercase tracking-wider">
              Transparent Licensing
            </span>
            <h2 className="text-3xl font-extrabold text-white">
              Pricing Options for {product.name}
            </h2>

            {/* Toggle Switch */}
            <div className="inline-flex items-center bg-black/60 p-1.5 rounded-2xl border border-white/15 shadow-xl text-xs font-semibold">
              <button
                onClick={() => setPricingCycle('monthly')}
                className={`px-4 py-2 rounded-xl transition-all ${
                  pricingCycle === 'monthly' ? 'bg-indigo-600 text-white shadow' : 'text-gray-400 hover:text-white'
                }`}
              >
                Monthly Billed
              </button>
              <button
                onClick={() => setPricingCycle('yearly')}
                className={`px-4 py-2 rounded-xl transition-all relative ${
                  pricingCycle === 'yearly' ? 'bg-indigo-600 text-white shadow' : 'text-gray-400 hover:text-white'
                }`}
              >
                Yearly Billed
                <span className="ml-1 text-[9px] font-extrabold px-1.5 py-0.5 rounded bg-emerald-500 text-white uppercase">
                  SAVE 20%
                </span>
              </button>
              <button
                onClick={() => setPricingCycle('oneTime')}
                className={`px-4 py-2 rounded-xl transition-all ${
                  pricingCycle === 'oneTime' ? 'bg-indigo-600 text-white shadow' : 'text-gray-400 hover:text-white'
                }`}
              >
                One-Time License
              </button>
            </div>
          </div>

          {/* Pricing Highlight Card */}
          <div className="max-w-xl mx-auto glass-panel rounded-3xl p-8 border-2 border-indigo-500/50 text-center space-y-6 glow-purple relative">
            <span className="text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded-full bg-indigo-500 text-white">
              RECOMMENDED SELECTION
            </span>

            <div>
              <div className="text-5xl font-extrabold text-white font-mono tracking-tight">
                {product.pricing.currency}{currentPrice.toLocaleString()}
              </div>
              <div className="text-xs text-indigo-300 font-semibold mt-2 capitalize">
                {cycleLabel}
              </div>
            </div>

            <div className="space-y-2 text-xs text-gray-300 text-left pt-4 border-t border-white/10 max-w-md mx-auto">
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Unlimited Administrative Users & Agents</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Instant WhatsApp Sales & Notification Setup</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Firestore & Local Storage Sync</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>24/7 Priority SLA Technical Support</span>
              </div>
            </div>

            <div className="pt-2">
              <a
                href="#enquiry-form"
                className="w-full py-4 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-500 text-white font-bold text-xs uppercase tracking-wider block shadow-xl shadow-indigo-600/30 hover:opacity-95 transition-opacity"
              >
                Get Started with {product.name} ({pricingCycle})
              </a>
            </div>
          </div>
        </div>


        {/* 6. LEAD FORM SECTION */}
        <LeadFormSection
          source="product"
          refId={product.id}
          refName={product.name}
          refSlug={product.slug}
          defaultPlan={pricingCycle}
        />


        {/* 7. RELATED PRODUCTS CAROUSEL */}
        <div className="space-y-6 pt-6 border-t border-white/10">
          <h3 className="text-xl font-bold text-white">Explore Other "Next" Suite Products</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {relatedProducts.map(rel => (
              <Link
                key={rel.id}
                to={`/products/${rel.slug}`}
                className="glass-panel glass-panel-hover rounded-2xl p-5 border border-white/10 space-y-3 group"
              >
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-white group-hover:text-cyan-300">{rel.name}</span>
                  <span className="text-indigo-400 font-mono">₹{rel.pricing.monthly}/m</span>
                </div>
                <p className="text-xs text-gray-400 line-clamp-2">
                  {rel.tagline}
                </p>
              </Link>
            ))}
          </div>
        </div>

      </div>

      {/* Lightbox Modal for Screenshots */}
      {activeImage && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative max-w-4xl w-full">
            <button
              onClick={() => setActiveImage(null)}
              className="absolute -top-12 right-0 text-gray-300 hover:text-white p-2"
            >
              <X className="w-6 h-6" />
            </button>
            <img src={activeImage} alt="Preview" className="w-full h-auto rounded-2xl border border-white/20 shadow-2xl" />
          </div>
        </div>
      )}

      <FloatingWhatsApp contextName={product.name} />
    </div>
  );
};
