import React from 'react';
import PublicLayout from '@/components/PublicLayout';
import SectionHeader from '@/components/SectionHeader';
import GalleryFilter from '@/components/GalleryFilter';
import { getDatabase } from '@/lib/db';

export const metadata = {
  title: 'Media & Research Gallery | Zohreh Amiri Sardari',
  description: 'Structural models, systematic review flowcharts, academic portraiture, and research presentations.',
};

export default function GalleryPage() {
  const db = getDatabase();
  const { media } = db;

  return (
    <PublicLayout>
      <div className="py-16 sm:py-20 bg-[#070C18]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Visual Infrastructure"
            title="Media &amp; Research Gallery"
            subtitle="Structural models, systematic review flowcharts, academic portraiture, and research presentations"
          />

          <GalleryFilter initialMedia={media} />

          <div className="mt-16 p-6 rounded-2xl bg-[#0F172A] border border-[#1E293B] text-center text-xs text-slate-400">
            <p>
              Media files are stored on persistent server storage. Administrators can upload new high-resolution diagrams, video presentations, and PDF publications from the <a href="/admin/media" className="text-cyan-400 hover:underline">CMS Media Library</a>.
            </p>
          </div>
        </div>
      </div>
    </PublicLayout>
  );
}
