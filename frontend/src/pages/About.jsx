import React from 'react';
import { Link } from 'react-router-dom';
import { BrainCircuit, Sparkles, ShieldCheck, BarChart3, Cpu, ArrowLeft, ExternalLink } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] text-slate-200 selection:bg-purple-500 selection:text-white">
      <header className="border-b border-white/10 bg-[#0d0d16]/80 backdrop-blur-xl sticky top-0 z-30">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5 text-white font-black text-lg">
            <BrainCircuit className="w-6 h-6 text-purple-400" />
            <span>DataSense AI</span>
          </Link>
          <div className="flex items-center gap-5 text-xs font-semibold text-slate-300">
            <Link to="/guides" className="hover:text-cyan-400 transition-colors">Guides</Link>
            <Link to="/privacy-policy" className="hover:text-cyan-400 transition-colors">Privacy</Link>
            <Link to="/terms" className="hover:text-cyan-400 transition-colors">Terms</Link>
            <Link to="/contact" className="hover:text-cyan-400 transition-colors">Contact</Link>
            <Link to="/dashboard" className="px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-purple-600 to-cyan-500 text-white">
              Open Studio
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12 space-y-10">
        <div>
          <Link to="/" className="inline-flex items-center gap-1.5 text-xs text-purple-400 hover:text-purple-300 mb-4">
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
          </Link>
          <h1 className="text-3xl sm:text-5xl font-black text-white mb-4">
            About <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">DataSense AI</span>
          </h1>
          <p className="text-slate-300 text-base leading-relaxed">
            DataSense AI is an end-to-end automated data analytics platform designed to make enterprise-grade Exploratory Data Analysis (EDA), data hygiene remediation, pivot modeling, and AI storytelling accessible to students, founders, and business analysts in seconds—with zero setup or SQL expertise required.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10">
            <BarChart3 className="w-6 h-6 text-cyan-400 mb-3" />
            <h2 className="text-white font-bold text-base mb-2">Automated EDA Engine</h2>
            <p className="text-xs text-slate-400 leading-relaxed">
              Automatically profiles schemas, detects numerical vs. categorical distributions, evaluates correlations, and builds interactive charts in seconds.
            </p>
          </div>
          <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10">
            <ShieldCheck className="w-6 h-6 text-emerald-400 mb-3" />
            <h2 className="text-white font-bold text-base mb-2">DataSense Score™</h2>
            <p className="text-xs text-slate-400 leading-relaxed">
              Every uploaded file receives a transparent 0–100 health score weighted across Completeness (35%), Uniqueness (25%), Consistency (20%), and Validity (20%).
            </p>
          </div>
          <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10">
            <Cpu className="w-6 h-6 text-purple-400 mb-3" />
            <h2 className="text-white font-bold text-base mb-2">Bilingual AI Copilot</h2>
            <p className="text-xs text-slate-400 leading-relaxed">
              Powered by Google Gemini AI, users can interrogate datasets in natural English or Hinglish to surface executive summaries, anomalies, and forecasts.
            </p>
          </div>
        </div>

        <section className="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-purple-950/30 via-[#111118] to-cyan-950/20 border border-purple-500/20 space-y-4">
          <div className="flex items-center gap-2 text-purple-300 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-4 h-4" /> Creator & Vision
          </div>
          <h2 className="text-2xl font-black text-white">Built by Neeraj Narwariya</h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            DataSense AI was created by <strong>Neeraj Narwariya</strong> with the vision of replacing slow, repetitive spreadsheet cleaning and manual chart formatting with an instant, modern, browser-first analytics studio. Whether you are evaluating retail sales, loan portfolios, HR attrition, hospital metrics, or startup KPIs, DataSense AI gives you the complete toolkit of a data analyst in one workspace.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="https://www.linkedin.com/in/neeraj-narwariya-45a39b349"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600/20 border border-blue-500/30 text-blue-300 text-xs font-bold hover:bg-blue-600/30 transition-colors"
            >
              <span>Connect on LinkedIn</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <Link
              to="/guides"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 text-white text-xs font-bold hover:bg-white/15 transition-colors"
            >
              Read Analytics Guides →
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
