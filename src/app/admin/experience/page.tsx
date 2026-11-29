'use client';

import React, { useState, useEffect } from 'react';
import { Briefcase, Plus, Trash2, Save, CheckCircle2, AlertCircle } from 'lucide-react';
import { ExperienceItem } from '@/lib/types';

export default function AdminExperiencePage() {
  const [experience, setExperience] = useState<ExperienceItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/cms/experience')
      .then((res) => res.json())
      .then((data) => {
        if (data.data) setExperience(data.data);
      })
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    setSaving(true);
    setMessage(null);
    setError(null);

    try {
      const res = await fetch('/api/cms/experience', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(experience),
      });

      if (!res.ok) throw new Error('Failed to update experience');
      setMessage('Professional experience updated successfully.');
    } catch (err: any) {
      setError(err.message || 'Error saving changes');
    } finally {
      setSaving(false);
    }
  };

  const addPosition = () => {
    const newItem: ExperienceItem = {
      id: `exp-${Date.now()}`,
      title: 'New Position Title',
      organization: 'Organization Name',
      period: '2026 – Present',
      type: 'Academic Teaching',
      description: 'Enter description of duties...',
      responsibilities: ['Core achievement or responsibility'],
      order: experience.length + 1,
      isPublished: true,
    };
    setExperience([...experience, newItem]);
  };

  const removePosition = (id: string) => {
    setExperience(experience.filter((e) => e.id !== id));
  };

  if (loading) return <div className="text-slate-400 p-8">Loading experience records...</div>;

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between border-b border-slate-800 pb-6">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-cyan-400 block mb-1">
            CMS Content Collection
          </span>
          <h1 className="text-3xl font-serif font-bold text-slate-100 flex items-center space-x-2">
            <Briefcase className="w-7 h-7 text-cyan-400" />
            <span>Manage Professional Experience</span>
          </h1>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={addPosition}
            className="inline-flex items-center space-x-2 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white bg-emerald-700 hover:bg-emerald-600 rounded-lg shadow"
          >
            <Plus className="w-4 h-4" />
            <span>Add Position</span>
          </button>
          <button
            onClick={handleSave}
            disabled={saving}
            className="inline-flex items-center space-x-2 px-5 py-2 text-xs font-semibold uppercase tracking-wider text-white bg-cyan-700 hover:bg-cyan-600 disabled:opacity-50 rounded-lg shadow"
          >
            <Save className="w-4 h-4" />
            <span>{saving ? 'Saving...' : 'Save Timeline'}</span>
          </button>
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

      <div className="space-y-6">
        {experience.map((exp, idx) => (
          <div key={exp.id} className="p-6 rounded-2xl bg-[#0F172A] border border-[#1E293B] space-y-4 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="text-xs font-mono text-cyan-400 font-semibold">
                Entry #{idx + 1} &bull; {exp.title}
              </span>
              <button
                onClick={() => removePosition(exp.id)}
                className="text-xs text-rose-400 hover:text-rose-300 flex items-center space-x-1"
              >
                <Trash2 className="w-4 h-4" />
                <span>Delete</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
                  Position Title
                </label>
                <input
                  type="text"
                  value={exp.title}
                  onChange={(e) => {
                    const updated = [...experience];
                    updated[idx].title = e.target.value;
                    setExperience(updated);
                  }}
                  className="w-full px-3 py-2 text-sm bg-[#15203D] border border-slate-700 rounded text-slate-100"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
                  Organization / University
                </label>
                <input
                  type="text"
                  value={exp.organization}
                  onChange={(e) => {
                    const updated = [...experience];
                    updated[idx].organization = e.target.value;
                    setExperience(updated);
                  }}
                  className="w-full px-3 py-2 text-sm bg-[#15203D] border border-slate-700 rounded text-slate-100"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
                  Period
                </label>
                <input
                  type="text"
                  value={exp.period}
                  onChange={(e) => {
                    const updated = [...experience];
                    updated[idx].period = e.target.value;
                    setExperience(updated);
                  }}
                  className="w-full px-3 py-2 text-sm bg-[#15203D] border border-slate-700 rounded text-slate-100"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
                  Type
                </label>
                <select
                  value={exp.type}
                  onChange={(e) => {
                    const updated = [...experience];
                    updated[idx].type = e.target.value as any;
                    setExperience(updated);
                  }}
                  className="w-full px-3 py-2 text-sm bg-[#15203D] border border-slate-700 rounded text-slate-100"
                >
                  <option value="Academic Teaching">Academic Teaching</option>
                  <option value="Research & Analytics">Research & Analytics</option>
                  <option value="Consulting & Freelance">Consulting & Freelance</option>
                  <option value="Industry & Financial">Industry & Financial</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
                Description
              </label>
              <textarea
                rows={3}
                value={exp.description}
                onChange={(e) => {
                  const updated = [...experience];
                  updated[idx].description = e.target.value;
                  setExperience(updated);
                }}
                className="w-full px-3 py-2 text-sm bg-[#15203D] border border-slate-700 rounded text-slate-100"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
