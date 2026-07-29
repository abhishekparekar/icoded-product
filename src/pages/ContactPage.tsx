import React from 'react';
import { COMPANY_INFO } from '../data/mockData';
import { LeadFormSection } from '../components/LeadFormSection';
import { MapPin, Phone, Mail, MessageSquare, Clock, Globe } from 'lucide-react';
import { FloatingWhatsApp } from '../components/FloatingWhatsApp';

export const ContactPage: React.FC = () => {
  return (
    <div className="min-h-screen text-gray-100 pt-28 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 uppercase tracking-wider inline-flex items-center gap-1.5">
            <MessageSquare className="w-3.5 h-3.5" />
            Connect With Our Solutions Team
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
            Let's Build Something Great Together
          </h1>
          <p className="text-sm sm:text-base text-gray-300">
            Have questions about our 11 "Next" products or need a custom web/app software quote? Reach out below.
          </p>
        </div>

        {/* Contact Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-panel rounded-3xl p-6 border border-white/10 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
              <MessageSquare className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white">WhatsApp Sales Direct</h3>
            <p className="text-xs text-gray-400">Instant 1:1 chat with senior sales representative.</p>
            <a
              href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent("Hi NextGen team, I would like to get a quote.")}`}
              target="_blank"
              rel="noreferrer"
              className="text-xs font-semibold text-emerald-400 hover:text-emerald-300 inline-flex items-center gap-1"
            >
              Start WhatsApp Chat →
            </a>
          </div>

          <div className="glass-panel rounded-3xl p-6 border border-white/10 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold">
              <Phone className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white">Phone Support</h3>
            <p className="text-xs text-gray-400">{COMPANY_INFO.phone}</p>
            <span className="text-xs text-gray-400">Mon - Sat: 9:30 AM - 7:00 PM IST</span>
          </div>

          <div className="glass-panel rounded-3xl p-6 border border-white/10 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold">
              <Mail className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white">Email Address</h3>
            <p className="text-xs text-gray-400">{COMPANY_INFO.email}</p>
            <span className="text-xs text-gray-400">Response within 2 hours guaranteed</span>
          </div>
        </div>

        {/* Form Section */}
        <LeadFormSection
          source="general"
          refId="contact-page"
          refName="General Inquiry"
          refSlug="contact"
        />

      </div>

      <FloatingWhatsApp contextName="Contact Inquiry" />
    </div>
  );
};
