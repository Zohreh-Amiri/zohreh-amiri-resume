import React from 'react';
import PublicLayout from '@/components/PublicLayout';
import SectionHeader from '@/components/SectionHeader';
import BlogFilter from '@/components/BlogFilter';
import { getDatabase } from '@/lib/db';

export const metadata = {
  title: 'Academic Perspectives & Research Insights | Zohreh Amiri Sardari',
  description: 'In-depth analytical essays on AI-augmented management, structural equation modeling, and digital twin simulation.',
};

export default function BlogPage() {
  const db = getDatabase();
  const publishedPosts = db.blogPosts.filter((p) => p.status === 'published');

  return (
    <PublicLayout>
      <div className="py-16 sm:py-20 bg-[#070C18]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Thought Leadership"
            title="Academic Perspectives &amp; Research Insights"
            subtitle="In-depth analytical essays on AI-augmented management, structural equation modeling, and digital twin simulation"
          />

          <BlogFilter initialPosts={publishedPosts} />
        </div>
      </div>
    </PublicLayout>
  );
}
