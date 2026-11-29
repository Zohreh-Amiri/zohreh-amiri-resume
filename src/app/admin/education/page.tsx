'use client';

import React, { useState, useEffect } from 'react';
import { GraduationCap, Plus, Trash2, Save, CheckCircle2, AlertCircle } from 'lucide-react';
import { EducationItem } from '@/lib/types';

export default function AdminEducationPage() {
  const [education, setEducation] = useState<EducationItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/cms/education')
      .then((res) => res.json())
      .then((data) => {
        if (data.data) setEducation(data.data);
      })
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    setSaving(true);
    setMessage(null);
    setError(null);

    try {
      const res = await fetch('/api/cms/education', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(education),
      });

      if (!res.ok) throw new Error('Failed to update education records');
      setMessage('Education qualifications updated.');
    } catch (err: any) {
      setError(err.message || 'Error saving changes');
    } finally {
      setSaving(false);
    }
  };

  const addDegree = () => {
    const newItem: EducationItem = {
      id: `edu-${Date.now()}`,
      degree: 'Degree Title',
      institution: 'Institution Name',
      location: 'Location',
      period: '2026 – Present',
      status: 'In Progress',
      highlights: ['Academic milestone details'],
      order: education.length + 1,
      isPublished: true,
    };
    setEducation([...education, newItem]);
  };

  const removeDegree = (id: string) => {
    setEducation(education.filter((e) => e.id !== id));
  };

  if (loading) return <div className="text-slate-400 p-8">Loading education records...</div>;

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between border-b border-slate-800 pb-6">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-cyan-400 block mb-1">
            CMS Content Collection
          </span>
          <h1 className="text-3xl font-serif font-bold text-slate-100 flex items-center space-x-2">
            <GraduationCap className="w-7 h-7 text-cyan-400" />
            <span>Manage Academic &amp; Education Records</span>
          </h1>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={addDegree}
            className="inline-flex items-center space-x-2 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white bg-emerald-700 hover:bg-emerald-600 rounded-lg shadow"
          >
            <Plus className="w-4 h-4" />
            <span>Add Degree</span>
          </button>
          <button
            onClick={handleSave}
            disabled={saving}
            className="inline-flex items-center space-x-2 px-5 py-2 text-xs font-semibold uppercase tracking-wider text-white bg-cyan-700 hover:bg-cyan-600 disabled:opacity-50 rounded-lg shadow"
          >
            <Save className="w-4 h-4" />
            <span>{saving ? 'Saving...' : 'Save Records'}</span>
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
        {education.map((item, idx) => (
          <div key={item.id} className="p-6 rounded-2xl bg-[#0F172A] border border-[#1E293B] space-y-4 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="text-xs font-mono text-cyan-400 font-semibold">
                Entry #{idx + 1} &bull; {item.degree}
              </span>
              <button
                onClick={() => removeDegree(item.id)}
                className="text-xs text-rose-400 hover:text-rose-300 flex items-center space-x-1"
              >
                <Trash2 className="w-4 h-4" />
                <span>Delete</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
                  Degree / Program Title
                </label>
                <input
                  type="text"
                  value={item.degree}
                  onChange={(e) => {
                    const updated = [...education];
                    updated[idx].degree = e.target.value;
                    setEducation(updated);
                  }}
                  className="w-full px-3 py-2 text-sm bg-[#15203D] border border-slate-700 rounded text-slate-100"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
                  Institution
                </label>
                <input
                  type="text"
                  value={item.institution}
                  onChange={(e) => {
                    const updated = [...education];
                    updated[idx].institution = e.target.value;
                    setEducation(updated);
                  }}
                  className="w-full px-3 py-2 text-sm bg-[#15203D] border border-slate-700 rounded text-slate-100"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
                  Period
                </label>
                <input
                  type="text"
                  value={item.period}
                  onChange={(e) => {
                    const updated = [...education];
                    updated[idx].period = e.target.value;
                    setEducation(updated);
                  }}
                  className="w-full px-3 py-2 text-sm bg-[#15203D] border border-slate-700 rounded text-slate-100"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
                  Cumulative GPA
                </label>
                <input
                  type="text"
                  value={item.gpa || ''}
                  onChange={(e) => {
                    const updated = [...education];
                    updated[idx].gpa = e.target.value;
                    setEducation(updated);
                  }}
                  className="w-full px-3 py-2 text-sm bg-[#15203D] border border-slate-700 rounded text-slate-100"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
                  Status
                </label>
                <select
                  value={item.status}
                  onChange={(e) => {
                    const updated = [...education];
                    updated[idx].status = e.target.value as any;
                    setEducation(updated);
                  }}
                  className="w-full px-3 py-2 text-sm bg-[#15203D] border border-slate-700 rounded text-slate-100"
                >
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
                Thesis Title (if applicable)
              </label>
              <input
                type="text"
                value={item.thesisTitle || ''}
                onChange={(e) => {
                  const updated = [...education];
                  updated[idx].thesisTitle = e.target.value;
                  setEducation(updated);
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
