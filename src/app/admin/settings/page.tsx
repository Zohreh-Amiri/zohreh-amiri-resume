'use client';

import React, { useState, useEffect } from 'react';
import { Settings, Save, CheckCircle2, AlertCircle } from 'lucide-react';
import { SiteSettings } from '@/lib/types';

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/cms/siteSettings')
      .then((res) => res.json())
      .then((data) => {
        if (data.data) setSettings(data.data);
      })
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;

    setSaving(true);
    setMessage(null);
    setError(null);

    try {
      const res = await fetch('/api/cms/siteSettings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings),
      });

      if (!res.ok) throw new Error('Failed to update settings');
      setMessage('Site settings and SEO metadata saved.');
    } catch (err: any) {
      setError(err.message || 'Error saving settings');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="text-slate-400 p-8">Loading site settings...</div>;
  }

  if (!settings) {
    return <div className="text-rose-400 p-8">Site settings record not found.</div>;
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between border-b border-slate-800 pb-6">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-cyan-400 block mb-1">
            Configuration
          </span>
          <h1 className="text-3xl font-serif font-bold text-slate-100 flex items-center space-x-2">
            <Settings className="w-7 h-7 text-indigo-400" />
            <span>Site Identity &amp; SEO Controls</span>
          </h1>
        </div>
      </div>

      {message && (
        <div className="p-4 rounded-lg bg-emerald-950/80 border border-emerald-700/60 text-emerald-300 text-xs flex items-center space-x-2">
          <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
          <span>{message}</span>
        </div>
      )}

      {error && (
        <div className="p-4 rounded-lg bg-rose-950/80 border border-rose-700/60 text-rose-300 text-xs flex items-center space-x-2">
          <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6">
        <div className="p-8 rounded-2xl bg-[#0F172A] border border-[#1E293B] space-y-6 shadow-xl">
          <h3 className="font-serif text-lg font-bold text-slate-100 border-b border-slate-800 pb-3">
            Identity &amp; Metadata
          </h3>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
              Site Name
            </label>
            <input
              type="text"
              value={settings.siteName}
              onChange={(e) => setSettings({ ...settings, siteName: e.target.value })}
              className="w-full px-4 py-2.5 text-sm bg-[#15203D] border border-slate-700 rounded-lg text-slate-100"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
              Professional Headline
            </label>
            <input
              type="text"
              value={settings.professionalHeadline}
              onChange={(e) => setSettings({ ...settings, professionalHeadline: e.target.value })}
              className="w-full px-4 py-2.5 text-sm bg-[#15203D] border border-slate-700 rounded-lg text-slate-100"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
              Hero Supporting Statement
            </label>
            <textarea
              rows={2}
              value={settings.heroStatement}
              onChange={(e) => setSettings({ ...settings, heroStatement: e.target.value })}
              className="w-full px-4 py-2.5 text-sm bg-[#15203D] border border-slate-700 rounded-lg text-slate-100"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
                Contact Email
              </label>
              <input
                type="email"
                value={settings.email}
                onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                className="w-full px-4 py-2.5 text-sm bg-[#15203D] border border-slate-700 rounded-lg text-slate-100"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
                Location
              </label>
              <input
                type="text"
                value={settings.location}
                onChange={(e) => setSettings({ ...settings, location: e.target.value })}
                className="w-full px-4 py-2.5 text-sm bg-[#15203D] border border-slate-700 rounded-lg text-slate-100"
              />
            </div>
          </div>
        </div>

        {/* Scholarly & Social URLs */}
        <div className="p-8 rounded-2xl bg-[#0F172A] border border-[#1E293B] space-y-6 shadow-xl">
          <h3 className="font-serif text-lg font-bold text-slate-100 border-b border-slate-800 pb-3">
            External Scholarly &amp; Professional Profiles
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
                Google Scholar URL
              </label>
              <input
                type="text"
                value={settings.scholarUrl}
                onChange={(e) => setSettings({ ...settings, scholarUrl: e.target.value })}
                className="w-full px-4 py-2 text-xs font-mono bg-[#15203D] border border-slate-700 rounded text-slate-100"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
                ORCID URL
              </label>
              <input
                type="text"
                value={settings.orcidUrl}
                onChange={(e) => setSettings({ ...settings, orcidUrl: e.target.value })}
                className="w-full px-4 py-2 text-xs font-mono bg-[#15203D] border border-slate-700 rounded text-slate-100"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
                LinkedIn URL
              </label>
              <input
                type="text"
                value={settings.linkedinUrl}
                onChange={(e) => setSettings({ ...settings, linkedinUrl: e.target.value })}
                className="w-full px-4 py-2 text-xs font-mono bg-[#15203D] border border-slate-700 rounded text-slate-100"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
                CV Download Target URL
              </label>
              <input
                type="text"
                value={settings.cvPdfUrl}
                onChange={(e) => setSettings({ ...settings, cvPdfUrl: e.target.value })}
                className="w-full px-4 py-2 text-xs font-mono bg-[#15203D] border border-slate-700 rounded text-slate-100"
              />
            </div>
          </div>
        </div>

        {/* Global SEO */}
        <div className="p-8 rounded-2xl bg-[#0F172A] border border-[#1E293B] space-y-6 shadow-xl">
          <h3 className="font-serif text-lg font-bold text-slate-100 border-b border-slate-800 pb-3">
            Search Engine Optimization (SEO) Defaults
          </h3>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
              Default Meta Description
            </label>
            <textarea
              rows={3}
              value={settings.metaDescription}
              onChange={(e) => setSettings({ ...settings, metaDescription: e.target.value })}
              className="w-full px-4 py-2.5 text-sm bg-[#15203D] border border-slate-700 rounded-lg text-slate-100"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center space-x-2 px-8 py-3 text-xs font-semibold uppercase tracking-wider text-white bg-cyan-700 hover:bg-cyan-600 disabled:opacity-50 rounded-lg shadow-lg"
        >
          <Save className="w-4 h-4" />
          <span>{saving ? 'Saving...' : 'Save Site Settings'}</span>
        </button>
      </form>
    </div>
  );
}
