'use client';

import React, { useState } from 'react';
import { ResearchProjectItem, DoctoralAgendaItem } from '@/lib/types';
import { Search, FolderGit2, Sparkles, Filter, CheckCircle2 } from 'lucide-react';

interface ResearchFilterProps {
  initialWorkingPapers: ResearchProjectItem[];
  initialDoctoralAgenda: DoctoralAgendaItem[];
}

export default function ResearchFilter({
  initialWorkingPapers,
  initialDoctoralAgenda,
}: ResearchFilterProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<string>('All');

  const filterOptions = [
    'All',
    'Working Papers',
    'Doctoral Frontiers',
    'PRISMA & Systematic Review',
    'Fuzzy FUCOM & Multi-Criteria',
    'Big Data & ML',
  ];

  const filteredWorkingPapers = initialWorkingPapers.filter((wp) => {
    const matchesSearch =
      wp.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      wp.abstract.toLowerCase().includes(searchTerm.toLowerCase()) ||
      wp.context.toLowerCase().includes(searchTerm.toLowerCase());

    if (!matchesSearch) return false;

    if (filterType === 'All' || filterType === 'Working Papers') return true;
    if (filterType === 'PRISMA & Systematic Review') {
      return wp.methodology.some((m) => m.toLowerCase().includes('prisma') || m.toLowerCase().includes('review'));
    }
    if (filterType === 'Fuzzy FUCOM & Multi-Criteria') {
      return wp.methodology.some((m) => m.toLowerCase().includes('fucom') || m.toLowerCase().includes('fuzzy'));
    }
    if (filterType === 'Big Data & ML') {
      return wp.methodology.some((m) => m.toLowerCase().includes('big data') || m.toLowerCase().includes('machine learning'));
    }
    return false;
  });

  const filteredDoctoralAgenda = initialDoctoralAgenda.filter((da) => {
    const matchesSearch =
      da.theme.toLowerCase().includes(searchTerm.toLowerCase()) ||
      da.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      da.keywords.some((kw) => kw.toLowerCase().includes(searchTerm.toLowerCase()));

    if (!matchesSearch) return false;

    if (filterType === 'All' || filterType === 'Doctoral Frontiers') return true;
    return false;
  });

  return (
    <div className="space-y-12">
      {/* Search & Filter Controls */}
      <div className="space-y-6">
        <div className="relative max-w-2xl">
          <Search className="absolute left-4 top-3.5 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search working papers, methodologies, or doctoral themes..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-11 pr-4 py-3 text-sm bg-[#0F172A] border border-[#1E293B] rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
          />
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-2">
          {filterOptions.map((opt) => (
            <button
              key={opt}
              onClick={() => setFilterType(opt)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                filterType === opt
                  ? 'bg-cyan-700 text-white font-semibold shadow'
                  : 'bg-[#0F172A] text-slate-400 hover:text-white border border-[#1E293B]'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>

      {/* 1. Working Papers Section */}
      {filteredWorkingPapers.length > 0 && (
        <div className="space-y-6">
          <h3 className="font-serif text-2xl font-bold text-slate-100 flex items-center space-x-2">
            <FolderGit2 className="w-6 h-6 text-cyan-400" />
            <span>Working Papers &amp; Collaborative Inquiries ({filteredWorkingPapers.length})</span>
          </h3>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filteredWorkingPapers.map((rp) => (
              <div
                key={rp.id}
                className="p-8 rounded-2xl bg-[#0F172A] border border-[#1E293B] hover:border-cyan-500/50 transition-all flex flex-col justify-between space-y-6 shadow-lg"
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-mono px-3 py-1 rounded bg-amber-950/80 text-amber-300 border border-amber-800/60 font-semibold">
                      {rp.statusLabel}
                    </span>
                    <span className="text-xs text-slate-400 italic">{rp.context}</span>
                  </div>

                  <h4 className="font-serif text-xl sm:text-2xl font-bold text-slate-100 leading-snug">
                    {rp.title}
                  </h4>

                  {rp.collaborators && (
                    <p className="text-xs text-cyan-400 font-medium">
                      Research Collaborators: {rp.collaborators.join(', ')}
                    </p>
                  )}

                  <p className="text-sm text-slate-300 leading-relaxed">
                    {rp.abstract}
                  </p>

                  <div className="pt-2">
                    <span className="text-xs font-semibold text-slate-400 block mb-2">
                      Methodological Framework:
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {rp.methodology.map((m, i) => (
                        <span
                          key={i}
                          className="text-xs px-2.5 py-1 rounded bg-[#15203D] text-slate-300 border border-slate-700 font-mono"
                        >
                          {m}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#0B132B] border border-slate-800 space-y-1 text-xs text-slate-400">
                  <span className="font-semibold text-slate-300 block">Publication Target &amp; Current Status:</span>
                  <p>{rp.targetJournal}</p>
                  {rp.pendingWork && (
                    <p className="text-amber-300/90 italic pt-1">{rp.pendingWork}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 2. Doctoral Research Agenda Section */}
      {filteredDoctoralAgenda.length > 0 && (
        <div className="space-y-6 pt-6 border-t border-[#1C2541]">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <h3 className="font-serif text-2xl font-bold text-slate-100 flex items-center space-x-2">
              <Sparkles className="w-6 h-6 text-cyan-400" />
              <span>Doctoral Research Exploration Frontiers ({filteredDoctoralAgenda.length})</span>
            </h3>
            <span className="text-xs text-slate-400 italic">
              Themes under active simulation (not officially approved dissertation title)
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredDoctoralAgenda.map((item) => (
              <div
                key={item.id}
                className="p-6 rounded-xl bg-[#0F172A] border border-[#1E293B] hover:border-slate-700 transition-all space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono px-2.5 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800/60 font-semibold">
                    {item.status}
                  </span>
                </div>

                <h4 className="font-serif text-lg font-bold text-slate-100">
                  {item.theme}
                </h4>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {item.description}
                </p>

                <div className="pt-2 flex flex-wrap gap-1.5">
                  {item.keywords.map((kw, i) => (
                    <span key={i} className="text-[10px] px-2 py-0.5 rounded bg-[#0B132B] text-slate-400 border border-slate-800">
                      #{kw}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {filteredWorkingPapers.length === 0 && filteredDoctoralAgenda.length === 0 && (
        <div className="py-16 text-center text-slate-400">
          <p>No research records found matching "{searchTerm}". Please adjust your filter or keywords.</p>
        </div>
      )}
    </div>
  );
}
