import React from 'react';
import PublicLayout from '@/components/PublicLayout';
import SectionHeader from '@/components/SectionHeader';
import Badge from '@/components/Badge';
import { getDatabase } from '@/lib/db';
import {
  Briefcase,
  GraduationCap,
  Calendar,
  CheckCircle2,
  Users,
  Award,
} from 'lucide-react';

export const metadata = {
  title: 'Professional Experience & Teaching | Zohreh Amiri Sardari',
  description: 'Chronological timeline of university teaching, analytical consulting, research advising, and AI data modeling.',
};

export default function ExperiencePage() {
  const db = getDatabase();
  const { experience } = db;
  const publishedExperience = experience.filter((e) => e.isPublished);

  const getTypeVariant = (type: string) => {
    switch (type) {
      case 'Academic Teaching':
        return 'cyan';
      case 'Research & Analytics':
        return 'emerald';
      case 'Consulting & Freelance':
        return 'blue';
      default:
        return 'slate';
    }
  };

  return (
    <PublicLayout>
      <div className="py-16 sm:py-20 bg-[#070C18]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Professional Trajectory"
            title="Chronological Professional &amp; Teaching Timeline"
            subtitle="University lecturing, analytical consulting, text-based AI research modeling, and corporate accounting"
          />

          <div className="relative border-l-2 border-[#1E293B] ml-4 sm:ml-8 space-y-12">
            {publishedExperience.map((exp) => (
              <div key={exp.id} className="relative pl-6 sm:pl-10">
                {/* Node circle */}
                <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-[#0B132B] border-2 border-cyan-400" />

                <div className="p-6 sm:p-8 rounded-2xl bg-[#0F172A] border border-[#1E293B] hover:border-cyan-500/40 transition-all shadow-lg space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
                    <div className="flex items-center space-x-2">
                      <Badge variant={getTypeVariant(exp.type) as any}>{exp.type}</Badge>
                      <span className="text-xs font-mono text-cyan-400 font-semibold">{exp.period}</span>
                    </div>
                    <span className="text-xs text-slate-400 font-medium">{exp.organization}</span>
                  </div>

                  <div>
                    <h3 className="font-serif text-2xl font-bold text-slate-100">
                      {exp.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                      {exp.description}
                    </p>
                  </div>

                  {exp.subjectsOrFocus && (
                    <div className="pt-1">
                      <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 block mb-1.5">
                        Subjects / Focus Areas:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {exp.subjectsOrFocus.map((s, i) => (
                          <span
                            key={i}
                            className="text-xs px-2.5 py-0.5 rounded bg-[#0B132B] text-cyan-300 border border-slate-800"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {exp.evaluationNotes && (
                    <div className="p-3.5 rounded-lg bg-[#0B132B] border border-cyan-500/30 text-xs text-slate-300">
                      <span className="font-semibold text-cyan-400 block mb-0.5">Teaching Evaluation Feedback:</span>
                      {exp.evaluationNotes}
                    </div>
                  )}

                  <div className="space-y-1.5 pt-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 block">
                      Core Responsibilities &amp; Highlights:
                    </span>
                    <ul className="space-y-1 text-xs text-slate-300">
                      {exp.responsibilities.map((r, i) => (
                        <li key={i} className="flex items-start space-x-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 mt-0.5 shrink-0" />
                          <span>{r}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PublicLayout>
  );
}
