import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import PublicLayout from '@/components/PublicLayout';
import Badge from '@/components/Badge';
import { getProjectBySlug, getDatabase } from '@/lib/db';
import { ArrowLeft, CheckCircle2, ChevronRight, Download, FileText, Layers } from 'lucide-react';

interface ProjectPageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  const db = getDatabase();
  return db.projects.map((p) => ({ slug: p.slug }));
}

export default function ProjectDetailPage({ params }: ProjectPageProps) {
  const project = getProjectBySlug(params.slug);

  if (!project) {
    notFound();
  }

  return (
    <PublicLayout>
      <div className="py-16 sm:py-20 bg-[#070C18]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/projects"
            className="inline-flex items-center space-x-2 text-xs font-semibold text-cyan-400 hover:text-cyan-300 mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Projects</span>
          </Link>

          <article className="p-8 sm:p-12 rounded-2xl bg-[#0F172A] border border-[#1E293B] shadow-2xl space-y-8">
            <div className="border-b border-slate-800 pb-6 space-y-4">
              <div className="flex items-center space-x-2">
                <Badge variant="cyan">{project.category}</Badge>
                <span className="text-xs font-mono text-cyan-400 font-semibold">
                  Role: {project.myRole}
                </span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl font-bold text-slate-100 leading-tight">
                {project.title}
              </h1>
            </div>

            {/* Problem Statement */}
            <div className="space-y-3">
              <h2 className="font-serif text-xl font-bold text-slate-100">
                Problem Context &amp; Motivation
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {project.problemStatement}
              </p>
            </div>

            {/* Objectives */}
            <div className="p-6 rounded-xl bg-[#0B132B] border border-slate-800 space-y-4">
              <h3 className="font-serif text-lg font-bold text-slate-100">
                Key Investigation Objectives
              </h3>
              <ul className="space-y-2 text-sm text-slate-300">
                {project.objectives.map((obj, i) => (
                  <li key={i} className="flex items-start space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 mt-1 shrink-0" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Methodology & Analytical Tools */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 rounded-xl bg-[#0B132B] border border-slate-800 space-y-2">
                <h3 className="font-serif text-lg font-bold text-slate-100">
                  Methodology
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {project.methodology}
                </p>
              </div>

              <div className="p-6 rounded-xl bg-[#0B132B] border border-slate-800 space-y-3">
                <h3 className="font-serif text-lg font-bold text-slate-100">
                  Analytical Tools
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.tools.map((tool, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded bg-[#15203D] text-cyan-300 text-xs font-mono border border-slate-700"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Analytical Process */}
            <div className="space-y-4">
              <h2 className="font-serif text-xl font-bold text-slate-100">
                Analytical Workflow &amp; Execution Stages
              </h2>
              <div className="space-y-3">
                {project.analyticalProcess.map((step, idx) => (
                  <div key={idx} className="p-4 rounded-lg bg-[#0B132B] border border-slate-800 flex items-start space-x-3 text-xs sm:text-sm text-slate-300">
                    <span className="w-6 h-6 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-800 flex items-center justify-center shrink-0 font-mono text-xs font-bold">
                      {idx + 1}
                    </span>
                    <span className="leading-relaxed">{step}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Verified Results & Practical Implications */}
            <div className="pt-6 border-t border-slate-800 space-y-4">
              {project.verifiedResults && (
                <div className="p-5 rounded-xl bg-emerald-950/40 border border-emerald-800/60 space-y-1">
                  <h3 className="font-serif text-base font-bold text-emerald-200">
                    Verified Findings &amp; Outcomes
                  </h3>
                  <p className="text-xs sm:text-sm text-emerald-300/90 leading-relaxed">
                    {project.verifiedResults}
                  </p>
                </div>
              )}

              <div className="p-5 rounded-xl bg-[#0B132B] border border-slate-800 space-y-1">
                <h3 className="font-serif text-base font-bold text-slate-100">
                  Practical &amp; Managerial Implications
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {project.practicalImplications}
                </p>
              </div>
            </div>
          </article>
        </div>
      </div>
    </PublicLayout>
  );
}
