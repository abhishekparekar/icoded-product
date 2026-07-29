import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { Send, CheckCircle2, Phone, Mail, User, MessageSquare, Sparkles } from 'lucide-react';
import { saveLead } from '../lib/firebase';

interface LeadFormSectionProps {
  source: 'product' | 'service' | 'general';
  refId: string;
  refName: string;
  refSlug: string;
  defaultPlan?: string;
}

export const LeadFormSection: React.FC<LeadFormSectionProps> = ({
  source,
  refId,
  refName,
  refSlug,
  defaultPlan = 'monthly'
}) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: `Hi, I am interested in ${refName}. Please share a live walkthrough demo and custom quotation.`,
    plan: defaultPlan
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      setErrorMsg('Please enter your Name and Phone number.');
      return;
    }

    setLoading(true);
    setErrorMsg('');

    try {
      await saveLead({
        name: formData.name,
        phone: formData.phone,
        email: formData.email,
        message: formData.message,
        source,
        refId,
        refName,
        refSlug,
        plan: formData.plan
      });

      // Trigger Confetti celebration
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });

      setSubmitted(true);
    } catch (err) {
      console.error(err);
      setErrorMsg('Submission failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="enquiry-form" className="glass-panel rounded-3xl p-6 sm:p-10 border border-white/10 relative overflow-hidden my-12">
      <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>

      {submitted ? (
        <div className="text-center py-10 space-y-4 animate-in fade-in duration-300">
          <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-500/40">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h3 className="text-2xl font-bold text-white">Enquiry Received Successfully!</h3>
          <p className="text-sm text-gray-300 max-w-md mx-auto">
            Thank you, <strong className="text-indigo-300">{formData.name}</strong>. Our senior solutions engineer will contact you on <strong className="text-emerald-400">{formData.phone}</strong> within 15 minutes.
          </p>
          <div className="pt-4">
            <button
              onClick={() => setSubmitted(false)}
              className="text-xs text-indigo-400 hover:text-indigo-300 underline font-medium"
            >
              Submit Another Enquiry
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Text */}
          <div className="lg:col-span-5 space-y-4">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
              <Sparkles className="w-3.5 h-3.5" />
              Get Instant Quote & Demo
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-tight">
              Ready to experience <span className="gradient-text">{refName}</span>?
            </h3>
            <p className="text-sm text-gray-300 leading-relaxed">
              Fill out the details below to receive live sandbox credentials, custom enterprise pricing, and personal support on WhatsApp.
            </p>

            <div className="space-y-3 pt-2 text-xs text-gray-400">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Zero obligation, 14-day trial access</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Saved directly to NextLead CRM engine</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Dedicated Technical Project Manager assigned</span>
              </div>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="lg:col-span-7 bg-black/40 border border-white/10 rounded-2xl p-6 space-y-4">
            {errorMsg && (
              <div className="p-3 rounded-xl bg-rose-500/20 border border-rose-500/30 text-rose-300 text-xs font-medium">
                {errorMsg}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-gray-300 block mb-1.5">
                  Full Name *
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-gray-500 absolute left-3.5 top-3" />
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rahul Sharma"
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-white/5 border border-white/15 rounded-xl pl-10 pr-3.5 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-indigo-400"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-300 block mb-1.5">
                  WhatsApp Phone Number *
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-gray-500 absolute left-3.5 top-3" />
                  <input
                    type="tel"
                    required
                    placeholder="e.g. +91 9876543210"
                    value={formData.phone}
                    onChange={e => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-white/5 border border-white/15 rounded-xl pl-10 pr-3.5 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-indigo-400"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-gray-300 block mb-1.5">
                  Business Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-gray-500 absolute left-3.5 top-3" />
                  <input
                    type="email"
                    placeholder="rahul@company.com"
                    value={formData.email}
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-white/5 border border-white/15 rounded-xl pl-10 pr-3.5 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-indigo-400"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-300 block mb-1.5">
                  Preferred Plan Tier
                </label>
                <select
                  value={formData.plan}
                  onChange={e => setFormData({ ...formData, plan: e.target.value })}
                  className="w-full bg-[#161d2d] border border-white/15 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-indigo-400"
                >
                  <option value="monthly">Monthly Subscription</option>
                  <option value="yearly">Yearly Discounted (-20%)</option>
                  <option value="oneTime">One-Time Perpetual License</option>
                  <option value="custom">Custom Enterprise Setup</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-gray-300 block mb-1.5">
                Requirements / Project Message
              </label>
              <textarea
                rows={3}
                value={formData.message}
                onChange={e => setFormData({ ...formData, message: e.target.value })}
                className="w-full bg-white/5 border border-white/15 rounded-xl p-3 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-indigo-400 resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-500 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-xl shadow-indigo-600/30 hover:opacity-95 transition-opacity disabled:opacity-50"
            >
              {loading ? (
                <span>Submitting to Firestore...</span>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  Request Demo & Quotation
                </>
              )}
            </button>
          </form>

        </div>
      )}
    </div>
  );
};
