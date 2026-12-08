import React from 'react';
import { Link } from 'react-router-dom';
import { BrainCircuit, ShieldCheck, ArrowLeft } from 'lucide-react';

export default function PrivacyPolicy() {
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
            <Link to="/terms" className="hover:text-cyan-400 transition-colors">Terms</Link>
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
            <ShieldCheck className="w-7 h-7 text-emerald-400" />
            <h1 className="text-3xl sm:text-4xl font-black text-white">Privacy Policy</h1>
          </div>
          <p className="text-xs text-slate-400">Last Updated: December 2026 • Effective Immediately</p>
        </div>

        <section className="space-y-6 text-sm leading-relaxed text-slate-300 bg-white/[0.03] border border-white/10 rounded-2xl p-6 sm:p-8">
          <div>
            <h2 className="text-lg font-bold text-white mb-2">1. Introduction</h2>
            <p>
              Welcome to <strong>DataSense AI</strong> (accessible at{' '}
              <a href="https://datasense-ai-roan.vercel.app" className="text-cyan-400 hover:underline">
                https://datasense-ai-roan.vercel.app
              </a>
              ). Protecting your privacy and uploaded datasets is one of our core priorities. This Privacy Policy document outlines the types of information collected and recorded by DataSense AI and how we use it.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-white mb-2">2. Dataset Processing & File Privacy</h2>
            <p>
              When you upload CSV, Excel (.xlsx/.xls), or JSON files to DataSense AI for Exploratory Data Analysis (EDA), data cleaning, pivot generation, or AI insights:
            </p>
            <ul className="list-disc pl-5 mt-2 space-y-1 text-slate-400">
              <li>Uploaded datasets are processed solely to generate statistical profiles, visualizations, cleaning previews, and PDF reports requested by you.</li>
              <li>We do not sell, rent, or distribute your uploaded business datasets to third-party data brokers.</li>
              <li>Statistical summaries sent to Google Gemini AI contain only aggregated metadata, column headers, or specific query context needed to answer your analytical prompts.</li>
              <li>No account registration or mandatory login is required to use free analytics tools.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-lg font-bold text-white mb-2">3. Google AdSense & Advertising Cookies</h2>
            <p>
              DataSense AI uses <strong>Google AdSense</strong> to display advertisements on free-tier pages so that our data analysis studio remains accessible at no cost.
            </p>
            <ul className="list-disc pl-5 mt-2 space-y-1 text-slate-400">
              <li>Third-party vendors, including Google, use cookies to serve ads based on a user&apos;s prior visits to our website or other websites on the internet.</li>
              <li>Google&apos;s use of advertising cookies enables it and its partners to serve ads to our users based on their visit to DataSense AI and/or other sites on the Internet.</li>
              <li>
                Users may opt out of personalized advertising by visiting{' '}
                <a
                  href="https://www.google.com/settings/ads"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-400 hover:underline"
                >
                  Google Ads Settings
                </a>
                . Alternatively, users can opt out of a third-party vendor&apos;s use of cookies for personalized advertising by visiting{' '}
                <a
                  href="https://www.aboutads.info/choices/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-400 hover:underline"
                >
                  www.aboutads.info
                </a>
                .
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-lg font-bold text-white mb-2">4. Log Files & Local Storage</h2>
            <p>
              Like standard web applications, our hosting providers (Vercel and Render) collect non-personally-identifying server logs such as browser type, referring page, and request timestamps for uptime monitoring and security. Locally in your browser, we use <code>localStorage</code> and <code>sessionStorage</code> solely to preserve your active workspace preferences, language selection (English/Hinglish), and Pro license status.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-white mb-2">5. GDPR & CCPA Data Protection Rights</h2>
            <p>
              Depending on your jurisdiction, you have the right to request access to, correction of, or deletion of any personal contact data you voluntarily shared with us, as well as the right to restrict or object to cookie-based personalization via your browser settings.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-white mb-2">6. Children&apos;s Information</h2>
            <p>
              DataSense AI does not knowingly collect any Personal Identifiable Information from children under the age of 13. If you believe that a child provided such information on our platform, please contact us immediately and we will promptly remove it.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-white mb-2">7. Contact Us</h2>
            <p>
              If you have additional questions or require more information about our Privacy Policy, please visit our{' '}
              <Link to="/contact" className="text-cyan-400 hover:underline">Contact page</Link> or email us at{' '}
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
