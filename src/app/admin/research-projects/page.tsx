'use client';

import React, { useState, useEffect } from 'react';
import { FolderGit2, Plus, Trash2, Save, CheckCircle2, AlertCircle } from 'lucide-react';
import { ResearchProjectItem } from '@/lib/types';

export default function AdminResearchProjectsPage() {
  const [projects, setProjects] = useState<ResearchProjectItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/cms/researchProjects')
      .then((res) => res.json())
      .then((data) => {
        if (data.data) setProjects(data.data);
      })
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    setSaving(true);
    setMessage(null);
    setError(null);

    try {
      const res = await fetch('/api/cms/researchProjects', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(projects),
      });

      if (!res.ok) throw new Error('Failed to update working papers');
      setMessage('Working papers & research projects updated.');
    } catch (err: any) {
      setError(err.message || 'Error saving changes');
    } finally {
      setSaving(false);
    }
  };

  const addProject = () => {
    const newItem: ResearchProjectItem = {
      id: `rp-${Date.now()}`,
      title: 'New Working Paper Title',
      status: 'working_paper',
      statusLabel: 'Working Paper / In Progress',
      methodology: ['Systematic Review', 'Quantitative Modeling'],
      abstract: 'Enter working paper abstract...',
      targetJournal: 'Target Journal',
      context: 'Research Field',
      order: projects.length + 1,
      isPublished: true,
    };
    setProjects([...projects, newItem]);
  };

  const removeProject = (id: string) => {
    setProjects(projects.filter((p) => p.id !== id));
  };

  if (loading) return <div className="text-slate-400 p-8">Loading research projects...</div>;

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between border-b border-slate-800 pb-6">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-cyan-400 block mb-1">
            CMS Content Collection
          </span>
          <h1 className="text-3xl font-serif font-bold text-slate-100 flex items-center space-x-2">
            <FolderGit2 className="w-7 h-7 text-cyan-400" />
            <span>Manage Working Papers &amp; Collaborative Inquiries</span>
          </h1>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={addProject}
            className="inline-flex items-center space-x-2 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white bg-emerald-700 hover:bg-emerald-600 rounded-lg shadow"
          >
            <Plus className="w-4 h-4" />
            <span>Add Working Paper</span>
          </button>
          <button
            onClick={handleSave}
            disabled={saving}
            className="inline-flex items-center space-x-2 px-5 py-2 text-xs font-semibold uppercase tracking-wider text-white bg-cyan-700 hover:bg-cyan-600 disabled:opacity-50 rounded-lg shadow"
          >
            <Save className="w-4 h-4" />
            <span>{saving ? 'Saving...' : 'Save Projects'}</span>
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
        {projects.map((proj, idx) => (
          <div key={proj.id} className="p-6 rounded-2xl bg-[#0F172A] border border-[#1E293B] space-y-4 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="text-xs font-mono text-cyan-400 font-semibold">
                Entry #{idx + 1} &bull; {proj.title}
              </span>
              <button
                onClick={() => removeProject(proj.id)}
                className="text-xs text-rose-400 hover:text-rose-300 flex items-center space-x-1"
              >
                <Trash2 className="w-4 h-4" />
                <span>Delete</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
                  Title
                </label>
                <input
                  type="text"
                  value={proj.title}
                  onChange={(e) => {
                    const updated = [...projects];
                    updated[idx].title = e.target.value;
                    setProjects(updated);
                  }}
                  className="w-full px-3 py-2 text-sm bg-[#15203D] border border-slate-700 rounded text-slate-100"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
                  Target Journal
                </label>
                <input
                  type="text"
                  value={proj.targetJournal || ''}
                  onChange={(e) => {
                    const updated = [...projects];
                    updated[idx].targetJournal = e.target.value;
                    setProjects(updated);
                  }}
                  className="w-full px-3 py-2 text-sm bg-[#15203D] border border-slate-700 rounded text-slate-100"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
                Abstract
              </label>
              <textarea
                rows={3}
                value={proj.abstract}
                onChange={(e) => {
                  const updated = [...projects];
                  updated[idx].abstract = e.target.value;
                  setProjects(updated);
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
