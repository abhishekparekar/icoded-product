import React from 'react';
import { COMPANY_INFO } from '../data/mockData';
import { Sparkles, ShieldCheck, Target, Award, Users, CheckCircle2 } from 'lucide-react';

export const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen text-gray-100 pt-28 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Hero Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 uppercase tracking-wider inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            Engineering Excellence Since 2020
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
            About NextGen Software Solutions
          </h1>
          <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
            We build ready-to-deploy enterprise SaaS products and custom web/mobile applications that power modern business operations.
          </p>
        </div>

        {/* Mission & Vision Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="glass-panel rounded-3xl p-8 border border-white/10 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-indigo-600/20 text-indigo-400 flex items-center justify-center font-bold">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">Our Core Mission</h3>
            <p className="text-xs text-gray-300 leading-relaxed">
              To eliminate friction in sales enablement and business operations by delivering shareable, animated software products that convert leads faster.
            </p>
          </div>

          <div className="glass-panel rounded-3xl p-8 border border-white/10 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-purple-600/20 text-purple-400 flex items-center justify-center font-bold">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">Technical Credibility</h3>
            <p className="text-xs text-gray-300 leading-relaxed">
              Every system is engineered using cutting-edge technologies: React, TypeScript, Node.js, Three.js WebGL visuals, and Google Cloud Firestore.
            </p>
          </div>

          <div className="glass-panel rounded-3xl p-8 border border-white/10 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-cyan-600/20 text-cyan-400 flex items-center justify-center font-bold">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">Customer Centricity</h3>
            <p className="text-xs text-gray-300 leading-relaxed">
              Over 450+ companies rely on our 11 "Next" products daily with guaranteed 99.9% uptime SLA and 24/7 technical support.
            </p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="glass-panel rounded-3xl p-10 border border-white/10 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {COMPANY_INFO.stats.map((st, i) => (
            <div key={i} className="space-y-1">
              <div className="text-4xl font-extrabold text-white font-mono">
                <span className="gradient-text">{st.value}</span>{st.suffix}
              </div>
              <div className="text-xs text-gray-400 font-semibold uppercase tracking-wider">{st.label}</div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};
