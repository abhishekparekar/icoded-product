import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { PRODUCTS_DATA, COMPANY_INFO } from '../data/mockData';
import { Search, Sparkles, ArrowRight, MessageSquare, Tag, Filter } from 'lucide-react';

export const ProductsPage: React.FC = () => {
  const [selectedCat, setSelectedCat] = useState('All');
  const [query, setQuery] = useState('');

  const categories = ['All', 'HR & Ops', 'Sales & Marketing', 'Education', 'Vertical SaaS', 'E-Commerce'];

  const filtered = PRODUCTS_DATA.filter(p => {
    const matchCat = selectedCat === 'All' || p.category === selectedCat;
    const matchQuery = p.name.toLowerCase().includes(query.toLowerCase()) ||
                       p.tagline.toLowerCase().includes(query.toLowerCase()) ||
                       p.shortDescription.toLowerCase().includes(query.toLowerCase());
    return matchCat && matchQuery;
  });

  return (
    <div className="min-h-screen text-gray-100 pt-28 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Title */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 uppercase tracking-wider inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            Product Suite Directory
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
            11 Ready-Made "Next" Products
          </h1>
          <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
            Every product below has a dedicated, animated deep link. Sales reps can copy any link and send it over WhatsApp for 1-click lead engagement.
          </p>
        </div>

        {/* Filter bar */}
        <div className="glass-panel rounded-2xl p-4 border border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCat(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold shrink-0 transition-all ${
                  selectedCat === cat
                    ? 'bg-gradient-to-r from-indigo-600 to-cyan-500 text-white shadow-md'
                    : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
            <input
              type="text"
              placeholder="Search products..."
              value={query}
              onChange={e => setQuery(e.target.value)}
              className="w-full bg-black/40 border border-white/15 rounded-xl pl-10 pr-4 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400"
            />
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((product) => (
            <div
              key={product.id}
              className="glass-panel glass-panel-hover rounded-3xl p-6 border border-white/10 flex flex-col justify-between group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center text-cyan-300 font-bold text-lg">
                    {product.name.substring(4, 6)}
                  </div>
                  {product.badge && (
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                      {product.badge}
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                    {product.name}
                  </h3>
                  <div className="text-xs text-indigo-400 font-semibold mt-0.5">
                    {product.category}
                  </div>
                </div>

                <p className="text-xs text-gray-300 line-clamp-2 leading-relaxed">
                  {product.tagline}
                </p>

                <div className="p-3 rounded-xl bg-black/40 border border-white/10 flex items-center justify-between font-mono text-xs">
                  <span className="text-gray-400">Monthly Plan:</span>
                  <span className="text-cyan-300 font-bold">₹{product.pricing.monthly.toLocaleString()} / mo</span>
                </div>
              </div>

              <div className="pt-6 flex items-center gap-2">
                <Link
                  to={`/products/${product.slug}`}
                  className="flex-1 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-md shadow-indigo-600/30 transition-all"
                >
                  View Product Page
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>

                <a
                  href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(`Hi NextGen, please share live demo for ${product.name} (${window.location.origin}/products/${product.slug})`)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 rounded-xl bg-emerald-600/20 hover:bg-emerald-600 text-emerald-400 hover:text-white border border-emerald-500/30 transition-colors"
                  title="Direct WhatsApp Demo Link"
                >
                  <MessageSquare className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};
