import React from 'react';
import Link from 'next/link';
import PublicLayout from '@/components/PublicLayout';
import SectionHeader from '@/components/SectionHeader';
import { getDatabase } from '@/lib/db';
import { Download, BookOpen, GraduationCap, ArrowRight, CheckCircle2, Globe2 } from 'lucide-react';

export const metadata = {
  title: 'About & Professional Biography | Zohreh Amiri Sardari',
  description: 'Detailed professional biography, research philosophy, and academic background of Zohreh Amiri Sardari.',
};

export default function AboutPage() {
  const db = getDatabase();
  const { biography, education } = db;

  return (
    <PublicLayout>
      <div className="py-16 sm:py-20 bg-[#070C18]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Curriculum &amp; Narrative"
            title="About Zohreh Amiri Sardari"
            subtitle="Business administration researcher, analytics practitioner, and doctoral scholar"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Main Longform Biography */}
            <div className="lg:col-span-8 space-y-8">
              <div className="p-8 rounded-2xl bg-[#0F172A] border border-[#1E293B] shadow-xl space-y-6">
                <h3 className="font-serif text-2xl font-bold text-slate-100">
                  Professional Narrative &amp; Background
                </h3>

                <div className="space-y-5 text-slate-300 text-base leading-relaxed">
                  {biography.fullBio.map((p, idx) => (
                    <p key={idx} className="text-justify sm:text-left">
                      {p}
                    </p>
                  ))}
                </div>

                <div className="pt-4 border-t border-[#1C2541] space-y-3">
                  <h4 className="font-serif text-lg font-bold text-cyan-300">
                    Research Philosophy &amp; Epistemology
                  </h4>
                  <blockquote className="p-4 rounded-lg bg-[#0B132B] border-l-4 border-cyan-500 text-slate-300 italic text-sm leading-relaxed">
                    "{biography.researchPhilosophy}"
                  </blockquote>
                </div>
              </div>

              {/* Languages & International Orientation */}
              <div className="p-8 rounded-2xl bg-[#0F172A] border border-[#1E293B] space-y-6">
                <div className="flex items-center space-x-3">
                  <Globe2 className="w-6 h-6 text-cyan-400" />
                  <h3 className="font-serif text-xl font-bold text-slate-100">
                    Language Competencies &amp; International Orientation
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-4 rounded-xl bg-[#0B132B] border border-slate-800">
                    <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider block">Academic Primary</span>
                    <span className="font-serif font-bold text-lg text-slate-100">English</span>
                    <p className="mt-1 text-xs text-slate-400">Professional &amp; Academic Research Proficiency</p>
                  </div>

                  <div className="p-4 rounded-xl bg-[#0B132B] border border-slate-800">
                    <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider block">Native</span>
                    <span className="font-serif font-bold text-lg text-slate-100">Persian (Farsi)</span>
                    <p className="mt-1 text-xs text-slate-400">Native Fluency &amp; Academic Writing</p>
                  </div>

                  <div className="p-4 rounded-xl bg-[#0B132B] border border-slate-800">
                    <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider block">Doctoral Environment</span>
                    <span className="font-serif font-bold text-lg text-slate-100">Turkish</span>
                    <p className="mt-1 text-xs text-slate-400">Host Country Educational Fluency</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar Overview */}
            <div className="lg:col-span-4 space-y-6">
              <div className="p-6 rounded-2xl bg-[#0F172A] border border-[#1E293B] space-y-6">
                <div className="aspect-[4/5] rounded-xl overflow-hidden bg-[#070C18]">
                  <img
                    src={biography.portraitUrl}
                    alt={biography.fullName}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="space-y-3">
                  <h4 className="font-serif text-xl font-bold text-slate-100">
                    {biography.fullName}
                  </h4>
                  <p className="text-xs font-medium text-cyan-400 uppercase tracking-wide">
                    {biography.academicTitle}
                  </p>
                  <p className="text-xs text-slate-400">
                    {biography.currentInstitution} &bull; {biography.currentDepartment}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-800 space-y-3">
                  <a
                    href={biography.cvDownloadUrl}
                    download
                    className="w-full inline-flex items-center justify-center space-x-2 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white bg-cyan-700 hover:bg-cyan-600 rounded-lg shadow transition-all"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download Academic CV</span>
                  </a>

                  <Link
                    href="/academic"
                    className="w-full inline-flex items-center justify-center space-x-2 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-slate-200 bg-[#15203D] hover:bg-[#1C2541] border border-slate-700 rounded-lg transition-all"
                  >
                    <GraduationCap className="w-4 h-4 text-cyan-400" />
                    <span>View Academic Degrees</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PublicLayout>
  );
}
