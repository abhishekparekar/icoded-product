import React, { useState } from 'react';
import { Share2, Copy, Check, MessageSquare, ExternalLink, Zap } from 'lucide-react';
import { COMPANY_INFO } from '../data/mockData';

interface ShareableLinkHelperProps {
  itemType: 'product' | 'service';
  itemName: string;
  itemSlug: string;
  selectedPlan?: string; // 'monthly' | 'yearly' | 'oneTime' | 'basic' | 'standard' | 'premium'
}

export const ShareableLinkHelper: React.FC<ShareableLinkHelperProps> = ({
  itemType,
  itemName,
  itemSlug,
  selectedPlan = 'monthly'
}) => {
  const [copied, setCopied] = useState(false);
  const [activePlan, setActivePlan] = useState(selectedPlan);

  // Generate full canonical URL with query param
  const baseUrl = `${window.location.origin}/${itemType === 'product' ? 'products' : 'services'}/${itemSlug}`;
  const shareableUrl = `${baseUrl}?plan=${activePlan}`;

  const defaultMessage = `Hi! Here is the detailed proposal for *${itemName}* (${activePlan.toUpperCase()} plan): ${shareableUrl}`;
  const whatsappShareUrl = `https://wa.me/?text=${encodeURIComponent(defaultMessage)}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(shareableUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="bg-gradient-to-r from-indigo-900/40 via-purple-900/40 to-slate-900/60 border border-indigo-500/30 rounded-2xl p-5 shadow-2xl backdrop-blur-xl relative overflow-hidden my-6">
      {/* Decorative badge */}
      <div className="absolute -right-12 -top-12 w-28 h-28 bg-indigo-500/20 rounded-full blur-2xl pointer-events-none"></div>

      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
              <Zap className="w-4 h-4 text-cyan-400" />
            </span>
            <h4 className="text-white text-sm font-bold tracking-wide flex items-center gap-2">
              Sales Enablement Direct Share URL
            </h4>
            <span className="text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              WhatsApp Ready
            </span>
          </div>
          <p className="text-xs text-gray-300">
            Share this custom link directly with your lead on WhatsApp to open the pre-configured <strong className="text-indigo-300">{itemName}</strong> details and pricing page.
          </p>
        </div>

        {/* Plan Selector Buttons */}
        <div className="flex items-center gap-1.5 bg-black/40 p-1 rounded-xl border border-white/10 shrink-0 text-xs">
          {itemType === 'product' ? (
            <>
              <button
                onClick={() => setActivePlan('monthly')}
                className={`px-3 py-1 rounded-lg transition-colors ${activePlan === 'monthly' ? 'bg-indigo-600 text-white font-semibold shadow' : 'text-gray-400 hover:text-white'}`}
              >
                Monthly
              </button>
              <button
                onClick={() => setActivePlan('yearly')}
                className={`px-3 py-1 rounded-lg transition-colors ${activePlan === 'yearly' ? 'bg-indigo-600 text-white font-semibold shadow' : 'text-gray-400 hover:text-white'}`}
              >
                Yearly (-20%)
              </button>
              <button
                onClick={() => setActivePlan('oneTime')}
                className={`px-3 py-1 rounded-lg transition-colors ${activePlan === 'oneTime' ? 'bg-indigo-600 text-white font-semibold shadow' : 'text-gray-400 hover:text-white'}`}
              >
                One-Time
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => setActivePlan('basic')}
                className={`px-3 py-1 rounded-lg transition-colors ${activePlan === 'basic' ? 'bg-indigo-600 text-white font-semibold shadow' : 'text-gray-400 hover:text-white'}`}
              >
                Basic
              </button>
              <button
                onClick={() => setActivePlan('standard')}
                className={`px-3 py-1 rounded-lg transition-colors ${activePlan === 'standard' ? 'bg-indigo-600 text-white font-semibold shadow' : 'text-gray-400 hover:text-white'}`}
              >
                Standard
              </button>
              <button
                onClick={() => setActivePlan('premium')}
                className={`px-3 py-1 rounded-lg transition-colors ${activePlan === 'premium' ? 'bg-indigo-600 text-white font-semibold shadow' : 'text-gray-400 hover:text-white'}`}
              >
                Premium
              </button>
            </>
          )}
        </div>
      </div>

      {/* URL Display & Action Buttons */}
      <div className="mt-4 flex flex-col sm:flex-row items-center gap-3">
        <div className="w-full bg-black/60 border border-white/10 rounded-xl px-3.5 py-2 text-xs font-mono text-cyan-300 truncate select-all flex items-center justify-between">
          <span className="truncate">{shareableUrl}</span>
          <span className="text-[10px] text-gray-500 ml-2 shrink-0">?plan={activePlan}</span>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto shrink-0">
          <button
            onClick={handleCopy}
            className={`w-full sm:w-auto px-4 py-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all shadow-md ${
              copied
                ? 'bg-emerald-600 text-white'
                : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/30'
            }`}
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'Link Copied!' : 'Copy Link'}
          </button>

          <a
            href={whatsappShareUrl}
            target="_blank"
            rel="noreferrer"
            className="w-full sm:w-auto px-4 py-2 rounded-xl text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white flex items-center justify-center gap-1.5 transition-all shadow-md shadow-emerald-600/30"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            Send on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
};
