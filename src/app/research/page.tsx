import React from 'react';
import PublicLayout from '@/components/PublicLayout';
import SectionHeader from '@/components/SectionHeader';
import ResearchFilter from '@/components/ResearchFilter';
import { getDatabase } from '@/lib/db';
import { Cpu } from 'lucide-react';

export const metadata = {
  title: 'Research Agenda & Working Papers | Zohreh Amiri Sardari',
  description: 'Ongoing research projects, doctoral research agenda in digital twins and AI governance, and methodological frameworks.',
};

export default function ResearchPage() {
  const db = getDatabase();
  const { researchProjects, doctoralAgenda } = db;

  const methodologies = [
    { name: 'Systematic Literature Review (PRISMA)', desc: 'Transparent, reproducible protocols for meta-synthesis of management literature.' },
    { name: 'Structural Equation Modeling (PLS-SEM & CB-SEM)', desc: 'Complex causal models, mediation analysis, and measurement validation in SmartPLS.' },
    { name: 'Multi-Criteria Decision-Making (MCDM)', desc: 'Fuzzy FUCOM and Analytic Hierarchy Process (AHP / Expert Choice) for strategic prioritization.' },
    { name: 'Bibliometric & Scientometric Mapping', desc: 'Co-citation analysis, keyword clustering, and intellectual structure visualization in VOSviewer.' },
    { name: 'Data Mining & Predictive Modeling', desc: 'Supervised classification, clustering, and exploratory pattern extraction from enterprise data.' },
    { name: 'Qualitative & Mixed-Methods Data Coding', desc: 'Thematic analysis and textual data annotation using MAXQDA and ATLAS.ti.' },
  ];

  const platforms = [
    { name: 'SmartPLS & SPSS', role: 'Structural Equation Modeling & Quantitative Testing', level: 'Advanced' },
    { name: 'VOSviewer', role: 'Bibliometric Network Visualizations', level: 'Advanced' },
    { name: 'MAXQDA & ATLAS.ti', role: 'Qualitative Coding & Text Analysis', level: 'Proficient' },
    { name: 'Expert Choice (AHP)', role: 'Multi-Criteria Decision Modeling', level: 'Advanced' },
    { name: 'R Statistical Software', role: 'Data Manipulation (dplyr), Visuals (ggplot2), Random Forest', level: 'Intermediate' },
    { name: 'Web of Science & Scopus', role: 'Systematic Citation & Literature Ingestion', level: 'Advanced' },
  ];

  return (
    <PublicLayout>
      <div className="py-16 sm:py-20 bg-[#070C18]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Scientific Exploration"
            title="Research Portfolio &amp; Methodologies"
            subtitle="Working papers, doctoral research frontiers, and multi-method analytical paradigms"
          />

          {/* Interactive Working Papers & Doctoral Filter */}
          <ResearchFilter
            initialWorkingPapers={researchProjects}
            initialDoctoralAgenda={doctoralAgenda}
          />

          {/* Methodological Expertise & Platforms */}
          <div className="space-y-8 pt-16 mt-16 border-t border-[#1C2541]">
            <h3 className="font-serif text-2xl font-bold text-slate-100 flex items-center space-x-2">
              <Cpu className="w-6 h-6 text-cyan-400" />
              <span>Research Methodologies &amp; Platforms</span>
            </h3>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Methodologies */}
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {methodologies.map((m, idx) => (
                  <div key={idx} className="p-5 rounded-xl bg-[#0F172A] border border-[#1E293B] space-y-2">
                    <h5 className="font-serif font-bold text-slate-100 text-sm">{m.name}</h5>
                    <p className="text-xs text-slate-400 leading-relaxed">{m.desc}</p>
                  </div>
                ))}
              </div>

              {/* Research Software & Databases */}
              <div className="lg:col-span-5 p-6 rounded-2xl bg-[#0F172A] border border-[#1E293B] space-y-4">
                <h4 className="font-serif text-lg font-bold text-slate-100 border-b border-slate-800 pb-3">
                  Analytical Platforms &amp; Software
                </h4>
                <div className="space-y-3">
                  {platforms.map((p, idx) => (
                    <div key={idx} className="p-3 rounded-lg bg-[#0B132B] border border-slate-800 flex items-center justify-between text-xs">
                      <div>
                        <span className="font-semibold text-slate-200 block">{p.name}</span>
                        <span className="text-slate-400 text-[11px]">{p.role}</span>
                      </div>
                      <span className="font-mono text-cyan-400 px-2 py-0.5 rounded bg-cyan-950 text-[10px]">
                        {p.level}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PublicLayout>
  );
}
