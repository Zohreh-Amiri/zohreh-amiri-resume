'use client';

import React, { useState, useEffect } from 'react';
import { Cpu, Plus, Trash2, Save, CheckCircle2, AlertCircle } from 'lucide-react';
import { SkillItem } from '@/lib/types';

export default function AdminSkillsPage() {
  const [skills, setSkills] = useState<SkillItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/cms/skills')
      .then((res) => res.json())
      .then((data) => {
        if (data.data) setSkills(data.data);
      })
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    setSaving(true);
    setMessage(null);
    setError(null);

    try {
      const res = await fetch('/api/cms/skills', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(skills),
      });

      if (!res.ok) throw new Error('Failed to update skills');
      setMessage('Skills & competencies saved successfully.');
    } catch (err: any) {
      setError(err.message || 'Error saving changes');
    } finally {
      setSaving(false);
    }
  };

  const addSkill = () => {
    const newSkill: SkillItem = {
      id: `sk-${Date.now()}`,
      name: 'New Competency Group',
      category: 'Statistical Analysis',
      proficiencyLabel: 'Intermediate',
      tools: ['Tool 1', 'Tool 2'],
      description: 'Detail practical research applications...',
      order: skills.length + 1,
    };
    setSkills([...skills, newSkill]);
  };

  const removeSkill = (id: string) => {
    setSkills(skills.filter((s) => s.id !== id));
  };

  if (loading) return <div className="text-slate-400 p-8">Loading skills...</div>;

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between border-b border-slate-800 pb-6">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-cyan-400 block mb-1">
            CMS Content Collection
          </span>
          <h1 className="text-3xl font-serif font-bold text-slate-100 flex items-center space-x-2">
            <Cpu className="w-7 h-7 text-cyan-400" />
            <span>Manage Skills &amp; Technical Competencies</span>
          </h1>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={addSkill}
            className="inline-flex items-center space-x-2 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white bg-emerald-700 hover:bg-emerald-600 rounded-lg shadow"
          >
            <Plus className="w-4 h-4" />
            <span>Add Skill Group</span>
          </button>
          <button
            onClick={handleSave}
            disabled={saving}
            className="inline-flex items-center space-x-2 px-5 py-2 text-xs font-semibold uppercase tracking-wider text-white bg-cyan-700 hover:bg-cyan-600 disabled:opacity-50 rounded-lg shadow"
          >
            <Save className="w-4 h-4" />
            <span>{saving ? 'Saving...' : 'Save Skills'}</span>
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
        {skills.map((skill, idx) => (
          <div key={skill.id} className="p-6 rounded-2xl bg-[#0F172A] border border-[#1E293B] space-y-4 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="text-xs font-mono text-cyan-400 font-semibold">
                Entry #{idx + 1} &bull; {skill.name}
              </span>
              <button
                onClick={() => removeSkill(skill.id)}
                className="text-xs text-rose-400 hover:text-rose-300 flex items-center space-x-1"
              >
                <Trash2 className="w-4 h-4" />
                <span>Delete</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
                  Skill Group Name
                </label>
                <input
                  type="text"
                  value={skill.name}
                  onChange={(e) => {
                    const updated = [...skills];
                    updated[idx].name = e.target.value;
                    setSkills(updated);
                  }}
                  className="w-full px-3 py-2 text-sm bg-[#15203D] border border-slate-700 rounded text-slate-100"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
                  Category
                </label>
                <select
                  value={skill.category}
                  onChange={(e) => {
                    const updated = [...skills];
                    updated[idx].category = e.target.value as any;
                    setSkills(updated);
                  }}
                  className="w-full px-3 py-2 text-sm bg-[#15203D] border border-slate-700 rounded text-slate-100"
                >
                  <option value="Statistical Analysis">Statistical Analysis</option>
                  <option value="Programming & Data Analytics">Programming & Data Analytics</option>
                  <option value="Business Intelligence">Business Intelligence</option>
                  <option value="Analytical Software">Analytical Software</option>
                  <option value="AI & Emerging Technologies">AI & Emerging Technologies</option>
                  <option value="Professional Competencies">Professional Competencies</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
                  Proficiency Label
                </label>
                <select
                  value={skill.proficiencyLabel}
                  onChange={(e) => {
                    const updated = [...skills];
                    updated[idx].proficiencyLabel = e.target.value as any;
                    setSkills(updated);
                  }}
                  className="w-full px-3 py-2 text-sm bg-[#15203D] border border-slate-700 rounded text-slate-100"
                >
                  <option value="Advanced">Advanced</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Developing / Learning">Developing / Learning</option>
                  <option value="Foundational / Academic Focus">Foundational / Academic Focus</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
                Tools &amp; Techniques (comma-separated)
              </label>
              <input
                type="text"
                value={skill.tools ? skill.tools.join(', ') : ''}
                onChange={(e) => {
                  const updated = [...skills];
                  updated[idx].tools = e.target.value.split(',').map((t) => t.trim());
                  setSkills(updated);
                }}
                className="w-full px-3 py-2 text-sm bg-[#15203D] border border-slate-700 rounded text-slate-100 font-mono"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
