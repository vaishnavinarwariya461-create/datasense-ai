import React from 'react';
import { Link } from 'react-router-dom';
import { BrainCircuit, FileText, ArrowLeft } from 'lucide-react';

export default function Terms() {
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
            <Link to="/about" className="hover:text-cyan-400 transition-colors">About</Link>
            <Link to="/privacy-policy" className="hover:text-cyan-400 transition-colors">Privacy</Link>
            <Link to="/contact" className="hover:text-cyan-400 transition-colors">Contact</Link>
            <Link to="/dashboard" className="px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-purple-600 to-cyan-500 text-white">
              Open Studio
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12 space-y-8">
        <div>
          <Link to="/" className="inline-flex items-center gap-1.5 text-xs text-purple-400 hover:text-purple-300 mb-4">
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
          </Link>
          <div className="flex items-center gap-3 mb-2">
            <FileText className="w-7 h-7 text-purple-400" />
            <h1 className="text-3xl sm:text-4xl font-black text-white">Terms of Service</h1>
          </div>
          <p className="text-xs text-slate-400">Last Updated: December 2026</p>
        </div>

        <section className="space-y-6 text-sm leading-relaxed text-slate-300 bg-white/[0.03] border border-white/10 rounded-2xl p-6 sm:p-8">
          <div>
            <h2 className="text-lg font-bold text-white mb-2">1. Acceptance of Terms</h2>
            <p>
              By accessing and using <strong>DataSense AI</strong>, you accept and agree to be bound by these Terms of Service and our{' '}
              <Link to="/privacy-policy" className="text-cyan-400 hover:underline">Privacy Policy</Link>. If you do not agree with any part of these terms, please discontinue use of the platform.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-white mb-2">2. Description of Service</h2>
            <p>
              DataSense AI provides web-based exploratory data analysis (EDA), dataset quality auditing, automated data cleaning, pivot table generation, scenario simulation, interactive visualization, and AI-assisted analytical commentary.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-white mb-2">3. Free Tier vs. Pro Subscription</h2>
            <p>
              Core analytics capabilities—including CSV/Excel upload up to 10MB, automated EDA, DataSense Score™, standard charts, Hinglish/English AI chat, and sample templates—are provided free of charge. Optional Pro upgrades unlock expanded limits and priority features as clearly described on our homepage pricing table. Because digital license keys are delivered immediately upon confirmation, payments for Pro activations are non-refundable once a key is redeemed.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-white mb-2">4. Acceptable Use & Uploaded Content</h2>
            <ul className="list-disc pl-5 mt-2 space-y-1 text-slate-400">
              <li>You retain full ownership of all datasets you upload to DataSense AI.</li>
              <li>You agree not to upload malicious payloads, illegal material, or sensitive personally identifiable health/financial records without appropriate authorization.</li>
              <li>Automated scraping, DDoS attempts, or abuse of backend API endpoints is strictly prohibited.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-lg font-bold text-white mb-2">5. Analytical Disclaimer</h2>
            <p>
              Statistical forecasts, anomaly flags, What-If projections, and AI-generated narratives are provided for informational and decision-support purposes only. Always verify mission-critical financial, medical, or legal decisions with a qualified professional before acting on automated output.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-white mb-2">6. Contact</h2>
            <p>
              Questions regarding these Terms may be sent via our{' '}
              <Link to="/contact" className="text-cyan-400 hover:underline">Contact page</Link> or to{' '}
              <a href="mailto:vaishnavinarwariya461@gmail.com" className="text-cyan-400 hover:underline">
                vaishnavinarwariya461@gmail.com
              </a>.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
