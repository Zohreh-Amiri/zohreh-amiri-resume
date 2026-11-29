import React from 'react';
import PublicLayout from '@/components/PublicLayout';
import SectionHeader from '@/components/SectionHeader';
import Badge from '@/components/Badge';
import { getDatabase } from '@/lib/db';
import { Cpu, Award, CheckCircle2, ShieldCheck, Terminal, BarChart2 } from 'lucide-react';

export const metadata = {
  title: 'Skills & Technical Competencies | Zohreh Amiri Sardari',
  description: 'Evidence-based skills architecture, analytical tools, statistical modeling proficiencies, and professional certifications.',
};

export default function SkillsPage() {
  const db = getDatabase();
  const { skills, certifications } = db;

  const getProficiencyBadgeVariant = (level: string) => {
    switch (level) {
      case 'Advanced':
        return 'cyan';
      case 'Intermediate':
        return 'blue';
      case 'Developing / Learning':
        return 'amber';
      default:
        return 'slate';
    }
  };

  return (
    <PublicLayout>
      <div className="py-16 sm:py-20 bg-[#070C18]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Technical Architecture"
            title="Professional Skills &amp; Competencies"
            subtitle="Categorized by discipline, practical application, and verifiable capability (avoiding arbitrary percentages)"
          />

          {/* Skills Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {skills.map((skill) => (
              <div
                key={skill.id}
                className="p-8 rounded-2xl bg-[#0F172A] border border-[#1E293B] hover:border-cyan-500/40 transition-all flex flex-col justify-between shadow-lg"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono text-cyan-400 uppercase tracking-wider font-semibold">
                      {skill.category}
                    </span>
                    <Badge variant={getProficiencyBadgeVariant(skill.proficiencyLabel) as any}>
                      {skill.proficiencyLabel}
                    </Badge>
                  </div>

                  <h3 className="font-serif text-xl font-bold text-slate-100">
                    {skill.name}
                  </h3>

                  {skill.description && (
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {skill.description}
                    </p>
                  )}
                </div>

                {skill.tools && (
                  <div className="pt-6 mt-6 border-t border-slate-800">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 block mb-2">
                      Tools &amp; Techniques:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {skill.tools.map((t, i) => (
                        <span
                          key={i}
                          className="text-xs px-2.5 py-1 rounded bg-[#0B132B] text-slate-200 border border-slate-800 font-mono"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Certifications Section */}
          <div className="pt-8 border-t border-[#1C2541] space-y-8">
            <div className="flex items-center space-x-3">
              <Award className="w-6 h-6 text-cyan-400" />
              <h3 className="font-serif text-2xl font-bold text-slate-100">
                Certifications &amp; Professional Development
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {certifications.map((cert) => (
                <div
                  key={cert.id}
                  className="p-6 rounded-2xl bg-[#0F172A] border border-[#1E293B] space-y-3 shadow-md"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-cyan-400 font-semibold">{cert.issuer}</span>
                    <span className="text-xs text-slate-400">{cert.year}</span>
                  </div>

                  <h4 className="font-serif text-lg font-bold text-slate-100">
                    {cert.title}
                  </h4>

                  <p className="text-xs text-slate-300 leading-relaxed">
                    {cert.description}
                  </p>

                  <div className="pt-2 flex items-center space-x-1.5 text-xs text-emerald-400">
                    <ShieldCheck className="w-4 h-4 shrink-0" />
                    <span>Reported Training &bull; Level: {cert.level}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </PublicLayout>
  );
}
