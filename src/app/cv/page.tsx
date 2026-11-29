import React from 'react';
import PublicLayout from '@/components/PublicLayout';
import SectionHeader from '@/components/SectionHeader';
import CvView from '@/components/CvView';
import { getDatabase } from '@/lib/db';

export const metadata = {
  title: 'Curriculum Vitae | Zohreh Amiri Sardari',
  description: 'Full academic and professional CV of Zohreh Amiri Sardari, featuring verified doctoral credentials, publications, teaching, and analytical skills.',
};

export default function CvPage() {
  const db = getDatabase();
  const { biography, education, experience, publications, skills, certifications, siteSettings } = db;

  return (
    <PublicLayout>
      <div className="py-16 sm:py-20 bg-[#070C18]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Curriculum Vitae"
            title="Academic &amp; Professional Qualifications"
            subtitle="Explore research milestones, higher education teaching, and quantitative analytical experience"
          />

          <CvView
            biography={biography}
            education={education}
            experience={experience}
            publications={publications}
            skills={skills}
            certifications={certifications}
            siteSettings={siteSettings}
          />
        </div>
      </div>
    </PublicLayout>
  );
}
