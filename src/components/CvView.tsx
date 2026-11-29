'use client';

import React, { useState } from 'react';
import {
  Download,
  Printer,
  GraduationCap,
  Briefcase,
  BookOpen,
  Award,
  Cpu,
  Mail,
  MapPin,
  ExternalLink,
  CheckCircle2,
  SlidersHorizontal,
} from 'lucide-react';
import { Biography, EducationItem, ExperienceItem, PublicationItem, SkillItem, CertificationItem, SiteSettings } from '@/lib/types';
import Badge from '@/components/Badge';

interface CvViewProps {
  biography: Biography;
  education: EducationItem[];
  experience: ExperienceItem[];
  publications: PublicationItem[];
  skills: SkillItem[];
  certifications: CertificationItem[];
  siteSettings: SiteSettings;
}

export default function CvView({
  biography,
  education,
  experience,
  publications,
  skills,
  certifications,
  siteSettings,
}: CvViewProps) {
  const [cvMode, setCvMode] = useState<'academic' | 'analytics' | 'all'>('academic');

  const filteredExperience = experience.filter((exp) => {
    if (cvMode === 'all') return true;
    if (cvMode === 'academic') {
      return exp.type === 'Academic Teaching' || exp.type === 'Research & Analytics';
    }
    // Analytics & Professional mode
    return exp.type === 'Research & Analytics' || exp.type === 'Consulting & Freelance' || exp.type === 'Industry & Financial';
  });

  const handlePrint = () => {
    window.print();
  };

  return (
    <div>
      {/* Action & Filter Bar (Hidden in Print) */}
      <div className="print:hidden flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-10 p-6 rounded-2xl bg-[#0F172A] border border-[#1E293B] shadow-xl">
        {/* Mode Selector */}
        <div className="flex items-center space-x-2">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider mr-1 flex items-center space-x-1">
            <SlidersHorizontal className="w-3.5 h-3.5 text-cyan-400" />
            <span>CV Focus:</span>
          </span>
          <button
            onClick={() => setCvMode('academic')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              cvMode === 'academic'
                ? 'bg-cyan-700 text-white font-semibold shadow'
                : 'bg-[#15203D] text-slate-400 hover:text-white border border-slate-700'
            }`}
          >
            Academic &amp; Research CV
          </button>
          <button
            onClick={() => setCvMode('analytics')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              cvMode === 'analytics'
                ? 'bg-cyan-700 text-white font-semibold shadow'
                : 'bg-[#15203D] text-slate-400 hover:text-white border border-slate-700'
            }`}
          >
            Business Analytics &amp; Consulting
          </button>
          <button
            onClick={() => setCvMode('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              cvMode === 'all'
                ? 'bg-cyan-700 text-white font-semibold shadow'
                : 'bg-[#15203D] text-slate-400 hover:text-white border border-slate-700'
            }`}
          >
            Complete Integrated Profile
          </button>
        </div>

        {/* Buttons */}
        <div className="flex items-center space-x-3">
          <button
            onClick={handlePrint}
            className="inline-flex items-center space-x-2 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-slate-200 bg-[#15203D] hover:bg-[#1C2541] border border-slate-700 rounded-lg transition-all"
          >
            <Printer className="w-4 h-4 text-cyan-400" />
            <span>Print / Save PDF</span>
          </button>
          <a
            href={biography.cvDownloadUrl}
            download
            className="inline-flex items-center space-x-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white bg-cyan-700 hover:bg-cyan-600 rounded-lg shadow-lg hover:shadow-cyan-900/40 transition-all"
          >
            <Download className="w-4 h-4" />
            <span>Official CV (PDF)</span>
          </a>
        </div>
      </div>

      {/* CV Document Container (Formatted for Screen & Crisp Print) */}
      <div className="p-8 sm:p-14 rounded-2xl bg-[#0F172A] border border-[#1E293B] shadow-2xl print:bg-white print:text-black print:p-0 print:border-none print:shadow-none space-y-12">
        {/* Document Header */}
        <header className="border-b border-slate-800 print:border-gray-300 pb-8 space-y-3">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl sm:text-4xl font-serif font-bold text-slate-100 print:text-black">
                {biography.fullName}
              </h1>
              <p className="text-sm font-medium text-cyan-400 print:text-gray-700 mt-1">
                {biography.academicTitle}
              </p>
            </div>
            <div className="text-xs text-slate-400 print:text-gray-600 space-y-1 text-left sm:text-right font-mono">
              <p className="flex items-center sm:justify-end space-x-1">
                <MapPin className="w-3.5 h-3.5 text-cyan-400 print:hidden" />
                <span>{siteSettings.location}</span>
              </p>
              <p className="flex items-center sm:justify-end space-x-1">
                <Mail className="w-3.5 h-3.5 text-cyan-400 print:hidden" />
                <span>{siteSettings.email}</span>
              </p>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-slate-300 print:text-gray-800 leading-relaxed pt-2">
            {biography.shortBio}
          </p>
        </header>

        {/* 1. Higher Education */}
        <section className="space-y-6">
          <div className="flex items-center space-x-3 border-b border-slate-800 print:border-gray-300 pb-2">
            <GraduationCap className="w-5 h-5 text-cyan-400 print:text-gray-800" />
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-slate-100 print:text-black">
              Education &amp; Academic Qualifications
            </h2>
          </div>

          <div className="space-y-6">
            {education.map((edu) => (
              <div
                key={edu.id}
                className="p-6 rounded-xl bg-[#0B132B] border border-slate-800 print:bg-transparent print:border-b print:border-gray-200 print:p-0 print:pb-4 space-y-2.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-serif text-lg font-bold text-slate-100 print:text-black">
                    {edu.degree}
                  </h3>
                  <span className="text-xs font-mono text-cyan-400 print:text-gray-700 font-semibold">
                    {edu.period}
                  </span>
                </div>

                <p className="text-xs text-slate-400 print:text-gray-700">
                  <strong className="text-slate-200 print:text-black">{edu.institution}</strong> &bull; {edu.location}
                </p>

                {edu.gpa && (
                  <div className="inline-block text-[11px] font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 print:bg-gray-100 print:text-black">
                    GPA: {edu.gpa} {edu.funding ? `(${edu.funding})` : ''}
                  </div>
                )}

                {edu.thesisTitle && (
                  <div className="mt-2 text-xs text-slate-300 print:text-gray-800 bg-[#070C18] print:bg-gray-50 p-3 rounded border border-slate-800 print:border-gray-200">
                    <span className="font-semibold text-slate-200 print:text-black block mb-1">Thesis:</span>
                    <em>"{edu.thesisTitle}"</em>
                    {edu.grantInfo && (
                      <p className="mt-1 text-cyan-300 print:text-gray-700">{edu.grantInfo}</p>
                    )}
                  </div>
                )}

                {edu.examDetails && (
                  <div className="mt-2 text-xs text-emerald-300 print:text-gray-800 bg-emerald-950/40 print:bg-transparent p-2.5 rounded border border-emerald-800/40 print:border-none">
                    <span className="font-semibold block mb-0.5">Comprehensive Examination:</span>
                    {edu.examDetails}
                  </div>
                )}

                <ul className="space-y-1 text-xs text-slate-300 print:text-gray-800 pt-1">
                  {edu.highlights.map((h, i) => (
                    <li key={i} className="flex items-start space-x-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 print:bg-gray-800 mt-1 shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* 2. Professional & Academic Experience */}
        <section className="space-y-6">
          <div className="flex items-center space-x-3 border-b border-slate-800 print:border-gray-300 pb-2">
            <Briefcase className="w-5 h-5 text-cyan-400 print:text-gray-800" />
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-slate-100 print:text-black">
              Professional &amp; Teaching Experience
            </h2>
          </div>

          <div className="space-y-6">
            {filteredExperience.map((exp) => (
              <div
                key={exp.id}
                className="p-6 rounded-xl bg-[#0B132B] border border-slate-800 print:bg-transparent print:border-b print:border-gray-200 print:p-0 print:pb-4 space-y-2"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-serif text-lg font-bold text-slate-100 print:text-black">
                    {exp.title}
                  </h3>
                  <span className="text-xs font-mono text-cyan-400 print:text-gray-700 font-semibold">
                    {exp.period}
                  </span>
                </div>

                <p className="text-xs text-slate-400 print:text-gray-700 font-medium">
                  {exp.organization} &bull; <span className="italic">{exp.type}</span>
                </p>

                <p className="text-xs sm:text-sm text-slate-300 print:text-gray-800 leading-relaxed">
                  {exp.description}
                </p>

                {exp.evaluationNotes && (
                  <p className="text-xs text-cyan-300 print:text-gray-700 italic bg-[#070C18] print:bg-transparent p-2 rounded">
                    Evaluation Record: {exp.evaluationNotes}
                  </p>
                )}

                <ul className="space-y-1 text-xs text-slate-300 print:text-gray-800 pt-1">
                  {exp.responsibilities.map((r, i) => (
                    <li key={i} className="flex items-start space-x-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 print:bg-gray-800 mt-1 shrink-0" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Publications & Scholarly Output */}
        <section className="space-y-6">
          <div className="flex items-center space-x-3 border-b border-slate-800 print:border-gray-300 pb-2">
            <BookOpen className="w-5 h-5 text-cyan-400 print:text-gray-800" />
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-slate-100 print:text-black">
              Publications &amp; Citations
            </h2>
          </div>

          <div className="space-y-4">
            {publications.map((pub) => (
              <div
                key={pub.id}
                className="p-6 rounded-xl bg-[#0B132B] border border-slate-800 print:bg-transparent print:border-b print:border-gray-200 print:p-0 print:pb-4 space-y-2"
              >
                <div className="flex flex-wrap items-center gap-2 print:hidden">
                  <Badge variant="cyan">{pub.journal} ({pub.year})</Badge>
                  {pub.indexing.map((idx, i) => (
                    <Badge key={i} variant="blue">{idx}</Badge>
                  ))}
                  <Badge variant="emerald">{pub.citationsCount}+ Citations</Badge>
                </div>

                <h3 className="font-serif text-base sm:text-lg font-bold text-slate-100 print:text-black mt-2">
                  {pub.title}
                </h3>

                <p className="text-xs text-slate-400 print:text-gray-700">
                  {pub.journal}, Vol. {pub.volume}, Issue {pub.issue}, Art. {pub.articleNumber} ({pub.year}) &bull; Authors: {pub.authors.join('; ')}
                </p>

                <p className="text-xs text-slate-300 print:text-gray-800 leading-relaxed">
                  {pub.abstract}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Skills & Analytical Software */}
        <section className="space-y-6">
          <div className="flex items-center space-x-3 border-b border-slate-800 print:border-gray-300 pb-2">
            <Cpu className="w-5 h-5 text-cyan-400 print:text-gray-800" />
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-slate-100 print:text-black">
              Technical &amp; Analytical Competencies
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 print:grid-cols-2">
            {skills.map((s) => (
              <div
                key={s.id}
                className="p-4 rounded-lg bg-[#0B132B] border border-slate-800 print:bg-transparent print:border print:border-gray-200 space-y-1"
              >
                <span className="text-xs font-semibold text-slate-200 print:text-black block">
                  {s.name}
                </span>
                <span className="text-[11px] text-cyan-400 print:text-gray-600 font-mono block">
                  Level: {s.proficiencyLabel}
                </span>
                {s.tools && (
                  <p className="text-xs text-slate-400 print:text-gray-700">
                    {s.tools.join(', ')}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* 5. Certifications */}
        <section className="space-y-4">
          <div className="flex items-center space-x-3 border-b border-slate-800 print:border-gray-300 pb-2">
            <Award className="w-5 h-5 text-amber-400 print:text-gray-800" />
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-slate-100 print:text-black">
              Professional Certifications
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {certifications.map((c) => (
              <div
                key={c.id}
                className="p-4 rounded-lg bg-[#0B132B] border border-slate-800 print:bg-transparent print:border print:border-gray-200 text-xs space-y-1"
              >
                <span className="font-semibold text-slate-200 print:text-black block">{c.title}</span>
                <span className="text-cyan-400 print:text-gray-600 font-mono block">{c.issuer}</span>
                <p className="text-slate-400 print:text-gray-700">{c.description}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
