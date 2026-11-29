'use client';

import React, { useState } from 'react';
import { Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { ContactInquiry } from '@/lib/types';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    category: 'Academic Collaboration' as ContactInquiry['category'],
    message: '',
    honeypot: '',
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const categories: ContactInquiry['category'][] = [
    'Academic Collaboration',
    'Research Collaboration',
    'Teaching Opportunities',
    'Professional Opportunities',
    'Consulting',
    'General Inquiry',
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to send inquiry');
      }

      setSuccess(true);
      setFormData({
        name: '',
        email: '',
        subject: '',
        category: 'Academic Collaboration',
        message: '',
        honeypot: '',
      });
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 sm:p-10 rounded-2xl bg-[#0F172A] border border-[#1E293B] shadow-xl">
      <h3 className="text-2xl font-serif font-bold text-slate-100 mb-2">
        Initiate an Academic or Professional Discussion
      </h3>
      <p className="text-sm text-slate-400 mb-8 leading-relaxed">
        Please complete the form below. Inquiries regarding joint research initiatives, doctoral collaboration, quantitative analytical consulting, or university guest lectures are welcomed.
      </p>

      {success && (
        <div className="mb-6 p-4 rounded-lg bg-emerald-950/80 border border-emerald-700/60 text-emerald-300 text-sm flex items-start space-x-3">
          <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-400 mt-0.5" />
          <div>
            <h4 className="font-semibold text-emerald-200">Inquiry Dispatched</h4>
            <p className="mt-1 text-xs text-emerald-300/90">
              Thank you for getting in touch. Your message has been logged securely and will be reviewed promptly.
            </p>
          </div>
        </div>
      )}

      {error && (
        <div className="mb-6 p-4 rounded-lg bg-rose-950/80 border border-rose-700/60 text-rose-300 text-sm flex items-start space-x-3">
          <AlertCircle className="w-5 h-5 shrink-0 text-rose-400 mt-0.5" />
          <div>
            <h4 className="font-semibold text-rose-200">Submission Error</h4>
            <p className="mt-1 text-xs text-rose-300/90">{error}</p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <input
          type="text"
          value={formData.honeypot}
          onChange={(e) => setFormData({ ...formData, honeypot: e.target.value })}
          className="hidden"
          tabIndex={-1}
          autoComplete="off"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
              Full Name / Academic Title *
            </label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g. Dr. Alexander Weber"
              className="w-full px-4 py-3 text-sm bg-[#15203D] border border-slate-700 rounded-lg text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
              Email Address *
            </label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="alexander.weber@university.edu"
              className="w-full px-4 py-3 text-sm bg-[#15203D] border border-slate-700 rounded-lg text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
              Inquiry Category *
            </label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
              className="w-full px-4 py-3 text-sm bg-[#15203D] border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:border-cyan-500 transition-colors"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
              Subject *
            </label>
            <input
              type="text"
              required
              value={formData.subject}
              onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
              placeholder="e.g. Joint Research Proposal on AI &amp; Smart Budgeting"
              className="w-full px-4 py-3 text-sm bg-[#15203D] border border-slate-700 rounded-lg text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
            Detailed Message *
          </label>
          <textarea
            required
            rows={5}
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            placeholder="Please detail your institutional affiliation, project context, scope of inquiry, or analytical questions..."
            className="w-full px-4 py-3 text-sm bg-[#15203D] border border-slate-700 rounded-lg text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-8 py-3.5 text-xs font-semibold uppercase tracking-wider text-white bg-cyan-700 hover:bg-cyan-600 disabled:opacity-50 rounded-lg shadow-lg hover:shadow-cyan-900/40 transition-all"
        >
          <Send className="w-4 h-4" />
          <span>{loading ? 'Transmitting Message...' : 'Transmit Inquiry'}</span>
        </button>
      </form>
    </div>
  );
}
