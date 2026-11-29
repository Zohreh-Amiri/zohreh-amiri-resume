'use client';

import React, { useState, useEffect } from 'react';
import { Save, CheckCircle2, AlertCircle, User } from 'lucide-react';
import { Biography } from '@/lib/types';

export default function AdminBioPage() {
  const [bio, setBio] = useState<Biography | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/cms/biography')
      .then((res) => res.json())
      .then((data) => {
        if (data.data) setBio(data.data);
      })
      .catch((err) => setError('Failed to load biography'))
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!bio) return;

    setSaving(true);
    setMessage(null);
    setError(null);

    try {
      const res = await fetch('/api/cms/biography', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bio),
      });

      if (!res.ok) throw new Error('Failed to update biography');
      setMessage('Biography updated and published successfully.');
    } catch (err: any) {
      setError(err.message || 'Error saving changes');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="text-slate-400 p-8">Loading biography manager...</div>;
  }

  if (!bio) {
    return <div className="text-rose-400 p-8">Biography record not found.</div>;
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between border-b border-slate-800 pb-6">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-cyan-400 block mb-1">
            CMS Content Collection
          </span>
          <h1 className="text-3xl font-serif font-bold text-slate-100 flex items-center space-x-2">
            <User className="w-7 h-7 text-cyan-400" />
            <span>Manage Biography &amp; Professional Identity</span>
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
            Primary Identity &amp; Headline
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                Full Legal / Academic Name
              </label>
              <input
                type="text"
                value={bio.fullName}
                onChange={(e) => setBio({ ...bio, fullName: e.target.value })}
                className="w-full px-4 py-2.5 text-sm bg-[#15203D] border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                Academic Title &amp; Status
              </label>
              <input
                type="text"
                value={bio.academicTitle}
                onChange={(e) => setBio({ ...bio, academicTitle: e.target.value })}
                className="w-full px-4 py-2.5 text-sm bg-[#15203D] border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:border-cyan-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
              Concise Homepage Introduction
            </label>
            <textarea
              rows={3}
              value={bio.shortBio}
              onChange={(e) => setBio({ ...bio, shortBio: e.target.value })}
              className="w-full px-4 py-2.5 text-sm bg-[#15203D] border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:border-cyan-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
              Research Philosophy
            </label>
            <textarea
              rows={3}
              value={bio.researchPhilosophy}
              onChange={(e) => setBio({ ...bio, researchPhilosophy: e.target.value })}
              className="w-full px-4 py-2.5 text-sm bg-[#15203D] border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:border-cyan-500"
            />
          </div>
        </div>

        {/* Doctoral & Institutional Benchmarks */}
        <div className="p-8 rounded-2xl bg-[#0F172A] border border-[#1E293B] space-y-6 shadow-xl">
          <h3 className="font-serif text-lg font-bold text-slate-100 border-b border-slate-800 pb-3">
            Current Doctoral &amp; Academic Details
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                Current Institution
              </label>
              <input
                type="text"
                value={bio.currentInstitution}
                onChange={(e) => setBio({ ...bio, currentInstitution: e.target.value })}
                className="w-full px-4 py-2.5 text-sm bg-[#15203D] border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                Doctoral GPA
              </label>
              <input
                type="text"
                value={bio.doctoralGpa}
                onChange={(e) => setBio({ ...bio, doctoralGpa: e.target.value })}
                className="w-full px-4 py-2.5 text-sm bg-[#15203D] border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                Comprehensive Exam Date
              </label>
              <input
                type="text"
                value={bio.examPassedDate}
                onChange={(e) => setBio({ ...bio, examPassedDate: e.target.value })}
                className="w-full px-4 py-2.5 text-sm bg-[#15203D] border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:border-cyan-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
              Doctoral Scholarship Details
            </label>
            <input
              type="text"
              value={bio.scholarshipDetails}
              onChange={(e) => setBio({ ...bio, scholarshipDetails: e.target.value })}
              className="w-full px-4 py-2.5 text-sm bg-[#15203D] border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:border-cyan-500"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center space-x-2 px-8 py-3 text-xs font-semibold uppercase tracking-wider text-white bg-cyan-700 hover:bg-cyan-600 disabled:opacity-50 rounded-lg shadow-lg hover:shadow-cyan-900/40 transition-all"
        >
          <Save className="w-4 h-4" />
          <span>{saving ? 'Persisting Updates...' : 'Save & Publish Biography'}</span>
        </button>
      </form>
    </div>
  );
}
