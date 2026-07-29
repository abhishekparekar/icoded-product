import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getLeads } from '../lib/firebase';
import type { LeadSubmission } from '../lib/firebase';
import { PRODUCTS_DATA, SERVICES_DATA } from '../data/mockData';
import { 
  ShieldAlert, 
  Users, 
  Copy, 
  Check, 
  MessageSquare, 
  RefreshCw, 
  Search, 
  ExternalLink, 
  Sparkles,
  Database,
  Filter
} from 'lucide-react';

export const AdminDashboardPage: React.FC = () => {
  const [leads, setLeads] = useState<LeadSubmission[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const fetchLeadsData = async () => {
    setLoading(true);
    const data = await getLeads();
    setLeads(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchLeadsData();
  }, []);

  const filteredLeads = leads.filter(l => {
    const matchStatus = filterStatus === 'all' || l.status === filterStatus;
    const matchSearch = l.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        l.phone.includes(searchTerm) ||
                        l.refName.toLowerCase().includes(searchTerm.toLowerCase());
    return matchStatus && matchSearch;
  });

  const copyProductLink = (slug: string, type: 'products' | 'services') => {
    const url = `${window.location.origin}/${type}/${slug}?plan=yearly`;
    navigator.clipboard.writeText(url);
    setCopiedId(slug);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="min-h-screen text-gray-100 pt-28 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <div className="flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-indigo-400" />
              <h1 className="text-2xl sm:text-3xl font-bold text-white">
                Sales & Internal Admin Lead Portal
              </h1>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                LIVE FIRESTORE READ
              </span>
            </div>
            <p className="text-xs text-gray-400 mt-1">
              Manage leads captured from website forms and quickly grab 1-click shareable WhatsApp product URLs.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={fetchLeadsData}
              disabled={loading}
              className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold text-white flex items-center gap-1.5 border border-white/15 transition-colors"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              Refresh Leads Data
            </button>
          </div>
        </div>

        {/* 1. QUICK SALES PRODUCT LINK GENERATOR FOR REPS */}
        <div className="glass-panel rounded-3xl p-6 border border-indigo-500/30 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              1-Click Sales Link Copy Tool (for WhatsApp follow-up)
            </h3>
            <span className="text-xs text-gray-400">Click any product to copy direct link with ?plan=yearly</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5">
            {PRODUCTS_DATA.map((p) => (
              <button
                key={p.id}
                onClick={() => copyProductLink(p.slug, 'products')}
                className={`p-2.5 rounded-xl border text-left text-xs transition-all flex flex-col justify-between ${
                  copiedId === p.slug
                    ? 'bg-emerald-600/30 border-emerald-500 text-emerald-300'
                    : 'bg-white/5 border-white/10 hover:border-indigo-400 text-gray-300 hover:text-white'
                }`}
              >
                <div className="font-bold truncate">{p.name}</div>
                <div className="flex items-center justify-between text-[10px] text-gray-400 mt-2">
                  <span>₹{p.pricing.monthly}/m</span>
                  {copiedId === p.slug ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* 2. LEADS MANAGEMENT TABLE */}
        <div className="glass-panel rounded-3xl border border-white/10 overflow-hidden shadow-2xl space-y-4 p-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Database className="w-4 h-4 text-cyan-400" />
              <h3 className="text-base font-bold text-white">
                Captured Lead Inquiries ({filteredLeads.length})
              </h3>
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              <div className="relative flex-1 sm:w-64">
                <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  placeholder="Search lead name/phone..."
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  className="w-full bg-black/40 border border-white/15 rounded-xl pl-9 pr-3 py-1.5 text-xs text-white placeholder-gray-500 focus:outline-none"
                />
              </div>

              <select
                value={filterStatus}
                onChange={e => setFilterStatus(e.target.value)}
                className="bg-[#161d2d] border border-white/15 rounded-xl px-3 py-1.5 text-xs text-white"
              >
                <option value="all">All Statuses</option>
                <option value="new">New</option>
                <option value="contacted">Contacted</option>
                <option value="converted">Converted</option>
              </select>
            </div>
          </div>

          {loading ? (
            <div className="py-12 text-center text-xs text-gray-400">Loading leads database...</div>
          ) : filteredLeads.length === 0 ? (
            <div className="py-12 text-center text-xs text-gray-400 space-y-2">
              <div>No lead records found matching criteria.</div>
              <p className="text-[11px] text-gray-500">Submit an enquiry on any product detail page to test Firestore saving.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-white/5 border-b border-white/10 text-gray-400 font-semibold uppercase tracking-wider">
                    <th className="p-3">Lead Name</th>
                    <th className="p-3">WhatsApp / Email</th>
                    <th className="p-3">Interested Item</th>
                    <th className="p-3">Plan Tier</th>
                    <th className="p-3">Date</th>
                    <th className="p-3 text-right">Follow up</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-gray-200">
                  {filteredLeads.map((lead, idx) => (
                    <tr key={lead.id || idx} className="hover:bg-white/5 transition-colors">
                      <td className="p-3 font-bold text-white">{lead.name}</td>
                      <td className="p-3">
                        <div className="text-emerald-400 font-mono font-semibold">{lead.phone}</div>
                        <div className="text-[10px] text-gray-400">{lead.email || 'No email provided'}</div>
                      </td>
                      <td className="p-3">
                        <span className="font-semibold text-indigo-300">{lead.refName}</span>
                        <div className="text-[10px] text-gray-400 uppercase">{lead.source}</div>
                      </td>
                      <td className="p-3">
                        <span className="px-2 py-0.5 rounded-full bg-white/10 text-[10px] font-mono capitalize">
                          {lead.plan || 'monthly'}
                        </span>
                      </td>
                      <td className="p-3 text-[11px] text-gray-400">
                        {new Date(lead.createdAt).toLocaleDateString()}
                      </td>
                      <td className="p-3 text-right">
                        <a
                          href={`https://wa.me/${lead.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(`Hi ${lead.name}, this is NextGen Sales team following up regarding your enquiry for ${lead.refName}.`)}`}
                          target="_blank"
                          rel="noreferrer"
                          className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-[11px] inline-flex items-center gap-1 shadow"
                        >
                          <MessageSquare className="w-3 h-3" />
                          Reply WhatsApp
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
