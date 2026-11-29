import React from 'react';
import Link from 'next/link';
import PublicLayout from '@/components/PublicLayout';
import SectionHeader from '@/components/SectionHeader';
import Badge from '@/components/Badge';
import { getDatabase } from '@/lib/db';
import { FolderGit2, ArrowRight, Layers, CheckCircle2, FileText } from 'lucide-react';

export const metadata = {
  title: 'Research & Analytical Project Portfolio | Zohreh Amiri Sardari',
  description: 'Funded industry research projects, academic marketing investigations, and AI-enabled decision support models.',
};

export default function ProjectsPage() {
  const db = getDatabase();
  const { projects } = db;
  const publishedProjects = projects.filter((p) => p.status === 'published');

  return (
    <PublicLayout>
      <div className="py-16 sm:py-20 bg-[#070C18]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Project Portfolio"
            title="Research &amp; Analytical Projects"
            subtitle="Applied investigations addressing regional industrial competitiveness, health tourism sustainability, and AI managerial systems"
          />

          <div className="space-y-8">
            {publishedProjects.map((project) => (
              <div
                key={project.id}
                className="p-8 sm:p-10 rounded-2xl bg-[#0F172A] border border-[#1E293B] hover:border-cyan-500/40 transition-all shadow-xl space-y-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
                  <Badge variant="cyan">{project.category}</Badge>
                  <span className="text-xs font-mono text-cyan-400 font-semibold">
                    Role: {project.myRole}
                  </span>
                </div>

                <div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-slate-100 hover:text-cyan-300 transition-colors">
                    <Link href={`/projects/${project.slug}`}>
                      {project.title}
                    </Link>
                  </h3>
                  <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                    {project.problemStatement}
                  </p>
                </div>

                {/* Analytical Process & Tools */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                  <div className="p-4 rounded-xl bg-[#0B132B] border border-slate-800 space-y-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 block">
                      Core Objectives
                    </span>
                    <ul className="space-y-1 text-xs text-slate-300">
                      {project.objectives.map((obj, i) => (
                        <li key={i} className="flex items-start space-x-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 mt-0.5 shrink-0" />
                          <span>{obj}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-4 rounded-xl bg-[#0B132B] border border-slate-800 space-y-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 block">
                      Analytical Tools &amp; Methods
                    </span>
                    <p className="text-xs text-slate-300 mb-2">
                      <strong className="text-slate-100">Methodology:</strong> {project.methodology}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {project.tools.map((tool, i) => (
                        <span key={i} className="text-[11px] px-2.5 py-0.5 rounded bg-[#15203D] text-cyan-300 border border-slate-700">
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {project.verifiedResults && (
                  <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-800/50 text-xs text-emerald-200">
                    <strong className="text-emerald-100 block mb-1">Verified Outcomes:</strong>
                    {project.verifiedResults}
                  </div>
                )}

                <div className="pt-4 flex items-center justify-between text-xs text-slate-400">
                  <span>Practical Implications: {project.practicalImplications}</span>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center space-x-1.5 text-cyan-400 hover:text-cyan-300 font-semibold"
                  >
                    <span>Read Full Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PublicLayout>
  );
}
