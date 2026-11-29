import React from 'react';
import Link from 'next/link';
import PublicLayout from '@/components/PublicLayout';
import SectionHeader from '@/components/SectionHeader';
import Badge from '@/components/Badge';
import { getDatabase } from '@/lib/db';
import {
  GraduationCap,
  Award,
  BookOpen,
  FileCheck,
  Calendar,
  MapPin,
  CheckCircle2,
  Download,
  ArrowRight,
} from 'lucide-react';

export const metadata = {
  title: 'Academic Profile & Qualifications | Zohreh Amiri Sardari',
  description: 'Verified academic qualifications, doctoral milestones at Akdeniz University, master thesis with funded ISIPO grant, and educational trajectory.',
};

export default function AcademicPage() {
  const db = getDatabase();
  const { education, biography } = db;

  return (
    <PublicLayout>
      <div className="py-16 sm:py-20 bg-[#070C18]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Higher Education"
            title="Academic Profile &amp; Qualifications"
            subtitle="Doctoral scholarship, research thesis, national entrance milestones, and pedagogical foundations"
          />

          <div className="space-y-12">
            {/* 1. DOCTORAL STUDIES AT AKDENIZ UNIVERSITY */}
            <div className="p-8 sm:p-10 rounded-2xl bg-[#0F172A] border border-[#1E293B] shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6 mb-6">
                <div>
                  <div className="flex items-center space-x-2">
                    <Badge variant="cyan">Current Doctoral Program</Badge>
                    <Badge variant="emerald">GPA: 3.95 / 4.00</Badge>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-serif font-bold text-slate-100 mt-2">
                    Ph.D. in Business Administration
                  </h3>
                  <p className="text-sm text-cyan-400 font-medium">
                    Akdeniz University (AU) &bull; Department of Business Administration
                  </p>
                </div>

                <div className="text-right text-xs font-mono text-slate-400">
                  <div className="flex items-center justify-end space-x-1.5">
                    <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                    <span>August 2023 – 2027 (Expected)</span>
                  </div>
                  <div className="flex items-center justify-end space-x-1.5 mt-1">
                    <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Antalya, Türkiye</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Funding & Scholarship */}
                <div className="space-y-4">
                  <h4 className="font-serif text-lg font-bold text-slate-100 flex items-center space-x-2">
                    <Award className="w-5 h-5 text-amber-400" />
                    <span>Doctoral Funding &amp; Scholarship</span>
                  </h4>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Recipient of the competitive <strong className="text-slate-100">Türkiye Scholarships (YTB) Full Ph.D. Scholarship</strong>. The scholarship encompasses full tuition coverage, research stipend, monthly doctoral allowance, and institutional accommodation support.
                  </p>
                </div>

                {/* Comprehensive Examination Milestone */}
                <div className="p-5 rounded-xl bg-[#0B132B] border border-cyan-500/30 space-y-3">
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                    <h4 className="font-serif text-base font-bold text-slate-100">
                      Doctoral Comprehensive Examination Successfully Passed
                    </h4>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Concluded on <span className="text-cyan-300 font-semibold">{biography.examPassedDate}</span>. The examination comprised rigorous written and oral defense components across key domains:
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300 pt-1">
                    {biography.examScope.map((scope, idx) => (
                      <li key={idx} className="flex items-center space-x-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                        <span>{scope}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Dissertation Notice */}
              <div className="mt-8 pt-6 border-t border-slate-800 bg-[#070C18]/60 p-4 rounded-xl text-xs text-slate-400 italic">
                Note on Dissertation: In adherence to academic integrity principles, an unapproved thesis title is not presented as an officially registered dissertation. An editable doctoral research agenda is maintained separately on the research page.
              </div>
            </div>

            {/* 2. MASTER'S DEGREE & FUNDED INDUSTRY RESEARCH */}
            <div className="p-8 sm:p-10 rounded-2xl bg-[#0F172A] border border-[#1E293B] shadow-xl">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6 mb-6">
                <div>
                  <div className="flex items-center space-x-2">
                    <Badge variant="blue">Master of Arts</Badge>
                    <Badge variant="emerald">GPA: 3.77 / 4.00</Badge>
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-slate-100 mt-2">
                    Master of Arts in Entrepreneurship
                  </h3>
                  <p className="text-sm text-cyan-400 font-medium">
                    University of Sistan and Baluchestan &bull; Faculty of Management and Economics
                  </p>
                </div>

                <div className="text-right text-xs font-mono text-slate-400">
                  <div className="flex items-center justify-end space-x-1.5">
                    <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                    <span>September 2016 – September 2018</span>
                  </div>
                  <div className="flex items-center justify-end space-x-1.5 mt-1">
                    <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Zahedan, Iran</span>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                {/* Thesis details */}
                <div className="p-6 rounded-xl bg-[#0B132B] border border-slate-800 space-y-4">
                  <div className="flex items-center space-x-2">
                    <BookOpen className="w-5 h-5 text-cyan-400" />
                    <h4 className="font-serif text-lg font-bold text-slate-100">
                      Master's Thesis
                    </h4>
                  </div>
                  <p className="font-serif text-xl text-cyan-300 font-semibold italic">
                    "Identifying and Prioritizing Innovative Marketing Strategies for the Sistan Carpet Industry"
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-300 pt-2">
                    <div>
                      <span className="font-semibold text-slate-100 block">Methodological Approach:</span>
                      <span>Multi-criteria decision modeling, structured expert ranking, and empirical factor analysis.</span>
                    </div>
                    <div>
                      <span className="font-semibold text-slate-100 block">Grant &amp; Institutional Recognition:</span>
                      <span className="text-emerald-300">
                        Sole master candidate awarded a competitive funded industry research grant from ISIPO. Formal institutional satisfaction letter received.
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 3. BACHELOR'S DEGREE & COMPETITIVE ENTRANCE EXAMINATION */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Bachelor's */}
              <div className="p-8 rounded-2xl bg-[#0F172A] border border-[#1E293B] space-y-4">
                <div className="flex items-center space-x-2">
                  <Badge variant="slate">Bachelor of Arts</Badge>
                  <span className="text-xs font-mono text-slate-400">September 2008 – July 2012</span>
                </div>
                <h3 className="font-serif text-xl font-bold text-slate-100">
                  Bachelor of Arts in Business Management
                </h3>
                <p className="text-xs text-cyan-400 font-medium">
                  Payame Noor University, Iran
                </p>
                <p className="text-sm text-slate-300 leading-relaxed pt-2">
                  Completed comprehensive undergraduate curriculum in business administration, organizational behavior, marketing management, and accounting principles.
                </p>
              </div>

              {/* National Entrance Milestone */}
              <div className="p-8 rounded-2xl bg-[#0F172A] border border-[#1E293B] space-y-4">
                <div className="flex items-center space-x-2">
                  <Badge variant="amber">National Milestone</Badge>
                  <span className="text-xs font-mono text-slate-400">Competitive Examination</span>
                </div>
                <h3 className="font-serif text-xl font-bold text-slate-100">
                  National Ph.D. Entrance Examination (Iran)
                </h3>
                <p className="text-xs text-cyan-400 font-medium">
                  Rank 123 Nationwide
                </p>
                <p className="text-sm text-slate-300 leading-relaxed pt-2">
                  Achieved national examination rank 123 and was selected among only 14 candidates admitted into tuition-free Ph.D. positions at Razi University. Chose an international doctoral scholarship and academic path at Akdeniz University.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PublicLayout>
  );
}
