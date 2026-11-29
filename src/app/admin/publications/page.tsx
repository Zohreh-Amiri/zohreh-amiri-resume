'use client';

import React, { useState, useEffect } from 'react';
import { BookOpen, Plus, Trash2, Save, CheckCircle2, AlertCircle } from 'lucide-react';
import { PublicationItem } from '@/lib/types';

export default function AdminPublicationsPage() {
  const [publications, setPublications] = useState<PublicationItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/cms/publications')
      .then((res) => res.json())
      .then((data) => {
        if (data.data) setPublications(data.data);
      })
      .catch(() => setError('Failed to load publications'))
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    setSaving(true);
    setMessage(null);
    setError(null);

    try {
      const res = await fetch('/api/cms/publications', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(publications),
      });

      if (!res.ok) throw new Error('Failed to update publications');
      setMessage('Publication catalog saved and synced with public website.');
    } catch (err: any) {
      setError(err.message || 'Error saving changes');
    } finally {
      setSaving(false);
    }
  };

  const addPublication = () => {
    const newPub: PublicationItem = {
      id: `pub-${Date.now()}`,
      title: 'New Publication Title',
      authors: ['Zohreh Amiri Sardari'],
      journal: 'Journal Name',
      year: 2026,
      volume: '',
      issue: '',
      articleNumber: '',
      indexing: ['JCR Q2', 'Scopus'],
      subjectArea: 'Business Analytics',
      citationsCount: 0,
      abstract: 'Enter abstract here...',
      status: 'published',
      order: publications.length + 1,
      isPublished: true,
    };
    setPublications([...publications, newPub]);
  };

  const removePublication = (id: string) => {
    setPublications(publications.filter((p) => p.id !== id));
  };

  if (loading) {
    return <div className="text-slate-400 p-8">Loading publications...</div>;
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-cyan-400 block mb-1">
            CMS Content Collection
          </span>
          <h1 className="text-3xl font-serif font-bold text-slate-100 flex items-center space-x-2">
            <BookOpen className="w-7 h-7 text-emerald-400" />
            <span>Manage Academic Publications</span>
          </h1>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={addPublication}
            className="inline-flex items-center space-x-2 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white bg-emerald-700 hover:bg-emerald-600 rounded-lg shadow transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Add Publication</span>
          </button>
          <button
            onClick={handleSave}
            disabled={saving}
            className="inline-flex items-center space-x-2 px-5 py-2 text-xs font-semibold uppercase tracking-wider text-white bg-cyan-700 hover:bg-cyan-600 disabled:opacity-50 rounded-lg shadow transition-all"
          >
            <Save className="w-4 h-4" />
            <span>{saving ? 'Saving...' : 'Save Catalog'}</span>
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
        {publications.map((pub, idx) => (
          <div key={pub.id} className="p-6 sm:p-8 rounded-2xl bg-[#0F172A] border border-[#1E293B] space-y-4 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="text-xs font-mono text-cyan-400 font-semibold">
                Entry #{idx + 1} &bull; ID: {pub.id}
              </span>
              <button
                onClick={() => removePublication(pub.id)}
                className="text-xs text-rose-400 hover:text-rose-300 flex items-center space-x-1"
              >
                <Trash2 className="w-4 h-4" />
                <span>Delete</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
                  Article Title
                </label>
                <input
                  type="text"
                  value={pub.title}
                  onChange={(e) => {
                    const updated = [...publications];
                    updated[idx].title = e.target.value;
                    setPublications(updated);
                  }}
                  className="w-full px-3 py-2 text-sm bg-[#15203D] border border-slate-700 rounded text-slate-100"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
                  Journal Name
                </label>
                <input
                  type="text"
                  value={pub.journal}
                  onChange={(e) => {
                    const updated = [...publications];
                    updated[idx].journal = e.target.value;
                    setPublications(updated);
                  }}
                  className="w-full px-3 py-2 text-sm bg-[#15203D] border border-slate-700 rounded text-slate-100"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
                  Year
                </label>
                <input
                  type="number"
                  value={pub.year}
                  onChange={(e) => {
                    const updated = [...publications];
                    updated[idx].year = parseInt(e.target.value) || 2024;
                    setPublications(updated);
                  }}
                  className="w-full px-3 py-2 text-sm bg-[#15203D] border border-slate-700 rounded text-slate-100"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
                  Volume
                </label>
                <input
                  type="text"
                  value={pub.volume || ''}
                  onChange={(e) => {
                    const updated = [...publications];
                    updated[idx].volume = e.target.value;
                    setPublications(updated);
                  }}
                  className="w-full px-3 py-2 text-sm bg-[#15203D] border border-slate-700 rounded text-slate-100"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
                  Issue
                </label>
                <input
                  type="text"
                  value={pub.issue || ''}
                  onChange={(e) => {
                    const updated = [...publications];
                    updated[idx].issue = e.target.value;
                    setPublications(updated);
                  }}
                  className="w-full px-3 py-2 text-sm bg-[#15203D] border border-slate-700 rounded text-slate-100"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
                  Citations Count
                </label>
                <input
                  type="number"
                  value={pub.citationsCount}
                  onChange={(e) => {
                    const updated = [...publications];
                    updated[idx].citationsCount = parseInt(e.target.value) || 0;
                    setPublications(updated);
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
                value={pub.abstract}
                onChange={(e) => {
                  const updated = [...publications];
                  updated[idx].abstract = e.target.value;
                  setPublications(updated);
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
