import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BrainCircuit, Mail, MessageSquare, ArrowLeft, CheckCircle2, ExternalLink } from 'lucide-react';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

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
            <Link to="/terms" className="hover:text-cyan-400 transition-colors">Terms</Link>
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
          <h1 className="text-3xl sm:text-4xl font-black text-white mb-2">Contact & Support</h1>
          <p className="text-sm text-slate-400">
            Have a feature request, bug report, partnership inquiry, or Pro activation question? Reach out anytime.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 space-y-3">
              <Mail className="w-6 h-6 text-purple-400" />
              <h2 className="text-lg font-bold text-white">Direct Email</h2>
              <p className="text-xs text-slate-400 leading-relaxed">
                For support, privacy inquiries, or enterprise custom templates, email our team directly:
              </p>
              <a
                href="mailto:vaishnavinarwariya461@gmail.com"
                className="inline-block text-sm font-semibold text-cyan-400 hover:underline"
              >
                vaishnavinarwariya461@gmail.com
              </a>
            </div>

            <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 space-y-3">
              <MessageSquare className="w-6 h-6 text-blue-400" />
              <h2 className="text-lg font-bold text-white">LinkedIn (Fastest Response)</h2>
              <p className="text-xs text-slate-400 leading-relaxed">
                Connect directly with creator Neeraj Narwariya for Pro license verification or product feedback.
              </p>
              <a
                href="https://www.linkedin.com/in/neeraj-narwariya-45a39b349"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-400 hover:underline"
              >
                <span>linkedin.com/in/neeraj-narwariya-45a39b349</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10">
            <h2 className="text-lg font-bold text-white mb-4">Send a Message</h2>
            {submitted ? (
              <div className="p-6 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-2">
                <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
                <p className="text-sm font-bold text-white">Thank you for reaching out!</p>
                <p className="text-xs text-slate-300">
                  We have recorded your inquiry. For urgent queries, please message us on LinkedIn or email vaishnavinarwariya461@gmail.com.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full bg-white/[0.05] border border-white/10 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-purple-500"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full bg-white/[0.05] border border-white/10 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-purple-500"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Message</label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How can we help?"
                    className="w-full bg-white/[0.05] border border-white/10 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-purple-500"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-purple-600 to-cyan-500 hover:opacity-95 transition-opacity"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
