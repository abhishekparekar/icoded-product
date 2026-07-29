import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { PRODUCTS_DATA, SERVICES_DATA } from '../data/mockData';
import { Sparkles, Check, ArrowRight, ShieldCheck } from 'lucide-react';

export const PricingPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'products' | 'services'>('products');
  const [globalBilling, setGlobalBilling] = useState<'monthly' | 'yearly' | 'oneTime'>('yearly');

  return (
    <div className="min-h-screen text-gray-100 pt-28 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 uppercase tracking-wider inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            Transparent Master Pricing Matrix
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
            Simple, Predictable Software Investment
          </h1>
          <p className="text-sm sm:text-base text-gray-300">
            Compare pricing models across all 11 ready-made "Next" products and 3 development services.
          </p>

          {/* Master Tab Selector */}
          <div className="inline-flex items-center bg-black/60 p-1.5 rounded-2xl border border-white/15 shadow-xl text-xs font-semibold mt-4">
            <button
              onClick={() => setActiveTab('products')}
              className={`px-6 py-2.5 rounded-xl transition-all ${
                activeTab === 'products' ? 'bg-indigo-600 text-white shadow-lg' : 'text-gray-400 hover:text-white'
              }`}
            >
              11 "Next" Products Catalog
            </button>
            <button
              onClick={() => setActiveTab('services')}
              className={`px-6 py-2.5 rounded-xl transition-all ${
                activeTab === 'services' ? 'bg-indigo-600 text-white shadow-lg' : 'text-gray-400 hover:text-white'
              }`}
            >
              Development Services (3 Tiers)
            </button>
          </div>
        </div>

        {/* 1. PRODUCTS TAB */}
        {activeTab === 'products' && (
          <div className="space-y-8 animate-in fade-in duration-300">
            
            {/* Global Billing Cycle Toggle */}
            <div className="flex justify-center items-center gap-2 text-xs font-semibold">
              <span className="text-gray-400">View Pricing As:</span>
              <div className="bg-white/5 border border-white/10 p-1 rounded-xl flex items-center gap-1">
                <button
                  onClick={() => setGlobalBilling('monthly')}
                  className={`px-3 py-1.5 rounded-lg ${globalBilling === 'monthly' ? 'bg-indigo-600 text-white' : 'text-gray-400'}`}
                >
                  Monthly
                </button>
                <button
                  onClick={() => setGlobalBilling('yearly')}
                  className={`px-3 py-1.5 rounded-lg flex items-center gap-1 ${globalBilling === 'yearly' ? 'bg-indigo-600 text-white' : 'text-gray-400'}`}
                >
                  Yearly <span className="text-[9px] bg-emerald-500 text-white px-1 rounded">SAVE 20%</span>
                </button>
                <button
                  onClick={() => setGlobalBilling('oneTime')}
                  className={`px-3 py-1.5 rounded-lg ${globalBilling === 'oneTime' ? 'bg-indigo-600 text-white' : 'text-gray-400'}`}
                >
                  One-Time Perpetual
                </button>
              </div>
            </div>

            {/* Products Pricing Grid Table */}
            <div className="glass-panel rounded-3xl border border-white/10 overflow-hidden shadow-2xl">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-white/5 border-b border-white/10 text-gray-400 font-semibold uppercase tracking-wider">
                      <th className="p-4">Product Name</th>
                      <th className="p-4">Category</th>
                      <th className="p-4 text-center">Monthly Plan</th>
                      <th className="p-4 text-center">Yearly Plan (-20%)</th>
                      <th className="p-4 text-center">One-Time License</th>
                      <th className="p-4 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 text-gray-200">
                    {PRODUCTS_DATA.map((p) => (
                      <tr key={p.id} className="hover:bg-white/5 transition-colors">
                        <td className="p-4 font-bold text-white flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
                          <div>
                            <Link to={`/products/${p.slug}`} className="hover:text-cyan-300">
                              {p.name}
                            </Link>
                            <div className="text-[10px] text-gray-400 font-normal">{p.tagline}</div>
                          </div>
                        </td>
                        <td className="p-4 text-gray-400">{p.category}</td>
                        <td className="p-4 text-center font-mono font-semibold">
                          ₹{p.pricing.monthly.toLocaleString()} / mo
                        </td>
                        <td className="p-4 text-center font-mono font-semibold text-emerald-400">
                          ₹{p.pricing.yearly.toLocaleString()} / yr
                        </td>
                        <td className="p-4 text-center font-mono font-semibold text-cyan-300">
                          ₹{p.pricing.oneTime.toLocaleString()}
                        </td>
                        <td className="p-4 text-right">
                          <Link
                            to={`/products/${p.slug}?plan=${globalBilling}`}
                            className="px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold inline-flex items-center gap-1 shadow"
                          >
                            Share Link <ArrowRight className="w-3 h-3" />
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

        {/* 2. SERVICES TAB */}
        {activeTab === 'services' && (
          <div className="space-y-12 animate-in fade-in duration-300">
            {SERVICES_DATA.map((service) => (
              <div key={service.id} className="space-y-6">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-white">{service.name}</h3>
                    <p className="text-xs text-gray-400 mt-0.5">{service.shortDescription}</p>
                  </div>
                  <Link to={`/services/${service.slug}`} className="text-xs font-semibold text-indigo-400 hover:text-indigo-300">
                    View Full Process →
                  </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {service.tiers.map((tier) => (
                    <div
                      key={tier.name}
                      className={`glass-panel rounded-2xl p-6 border relative flex flex-col justify-between ${
                        tier.isPopular ? 'border-indigo-500/60 ring-2 ring-indigo-500/20' : 'border-white/10'
                      }`}
                    >
                      {tier.isPopular && (
                        <span className="absolute -top-3 left-1/2 -translate-x-1/2 text-[9px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-indigo-600 text-white">
                          RECOMMENDED
                        </span>
                      )}

                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <h4 className="text-lg font-bold text-white">{tier.name} Tier</h4>
                          <span className="text-xs text-gray-400">{tier.deliveryTime}</span>
                        </div>

                        <div className="text-3xl font-extrabold text-white font-mono">
                          ₹{tier.price.toLocaleString()}
                        </div>

                        <p className="text-xs text-gray-400">{tier.description}</p>

                        <div className="space-y-2 pt-2 border-t border-white/10 text-xs text-gray-300">
                          {tier.deliverables.map((d, i) => (
                            <div key={i} className="flex items-start gap-2">
                              <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                              <span>{d}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="pt-6">
                        <Link
                          to={`/services/${service.slug}?plan=${tier.name.toLowerCase()}`}
                          className="w-full py-2.5 rounded-xl bg-white/10 hover:bg-indigo-600 text-white font-semibold text-xs text-center block transition-colors"
                        >
                          Select {tier.name} Package
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};
