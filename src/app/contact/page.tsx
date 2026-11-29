import React from 'react';
import PublicLayout from '@/components/PublicLayout';
import SectionHeader from '@/components/SectionHeader';
import ContactForm from '@/components/ContactForm';
import { getDatabase } from '@/lib/db';
import { Mail, MapPin, ExternalLink, Globe, BookOpen, GraduationCap } from 'lucide-react';

export const metadata = {
  title: 'Contact & Collaboration Inquiries | Zohreh Amiri Sardari',
  description: 'Inquire regarding joint academic research, doctoral collaboration, quantitative consulting, or university guest lectures.',
};

export default function ContactPage() {
  const db = getDatabase();
  const { siteSettings, biography } = db;

  return (
    <PublicLayout>
      <div className="py-16 sm:py-20 bg-[#070C18]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Direct Inquiries"
            title="Academic &amp; Professional Networking"
            subtitle="Engage in collaborative research, analytical consulting, or doctoral seminar exchanges"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Column: Form */}
            <div className="lg:col-span-7">
              <ContactForm />
            </div>

            {/* Right Column: Institutional Details & Profiles */}
            <div className="lg:col-span-5 space-y-6">
              <div className="p-8 rounded-2xl bg-[#0F172A] border border-[#1E293B] shadow-xl space-y-6">
                <h3 className="font-serif text-xl font-bold text-slate-100 border-b border-slate-800 pb-4">
                  Institutional Affiliation &amp; Location
                </h3>

                <div className="space-y-4 text-xs sm:text-sm text-slate-300">
                  <div className="flex items-start space-x-3">
                    <GraduationCap className="w-5 h-5 text-cyan-400 mt-0.5 shrink-0" />
                    <div>
                      <span className="font-semibold text-slate-100 block">Current Department:</span>
                      <span>Department of Business Administration</span>
                      <span className="block text-slate-400">Akdeniz University (AU)</span>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <MapPin className="w-5 h-5 text-cyan-400 mt-0.5 shrink-0" />
                    <div>
                      <span className="font-semibold text-slate-100 block">Location:</span>
                      <span>{siteSettings.location}</span>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <Mail className="w-5 h-5 text-cyan-400 mt-0.5 shrink-0" />
                    <div>
                      <span className="font-semibold text-slate-100 block">Direct Academic Inquiries:</span>
                      <span className="font-mono text-cyan-300">{siteSettings.email}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-800 space-y-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 block">
                    Verified Scholarly Profiles
                  </span>

                  <div className="space-y-2 text-xs">
                    <a
                      href={siteSettings.scholarUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-3 rounded-lg bg-[#0B132B] border border-slate-800 hover:border-cyan-500/50 text-slate-200 transition-colors"
                    >
                      <span className="font-medium">Google Scholar Profile (100+ Citations)</span>
                      <ExternalLink className="w-3.5 h-3.5 text-cyan-400" />
                    </a>

                    <a
                      href={siteSettings.orcidUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-3 rounded-lg bg-[#0B132B] border border-slate-800 hover:border-cyan-500/50 text-slate-200 transition-colors"
                    >
                      <span className="font-medium">ORCID Profile</span>
                      <ExternalLink className="w-3.5 h-3.5 text-cyan-400" />
                    </a>

                    <a
                      href={siteSettings.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-3 rounded-lg bg-[#0B132B] border border-slate-800 hover:border-cyan-500/50 text-slate-200 transition-colors"
                    >
                      <span className="font-medium">LinkedIn Professional Network</span>
                      <ExternalLink className="w-3.5 h-3.5 text-cyan-400" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PublicLayout>
  );
}
