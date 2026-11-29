import React from 'react';
import { notFound } from 'next/navigation';
import PublicLayout from '@/components/PublicLayout';
import ReadingModeArticle from '@/components/ReadingModeArticle';
import StructuredData from '@/components/StructuredData';
import { getBlogPostBySlug, getApprovedComments, getDatabase } from '@/lib/db';

interface BlogPostPageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  const db = getDatabase();
  return db.blogPosts.map((p) => ({ slug: p.slug }));
}

export default function BlogPostDetailPage({ params }: BlogPostPageProps) {
  const post = getBlogPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  const approvedComments = getApprovedComments(post.id);

  // Extract headings
  const lines = post.content.split('\n');
  const headings = lines
    .filter((l) => l.startsWith('### '))
    .map((l) => l.replace('### ', '').trim());

  return (
    <PublicLayout>
      <StructuredData type="BlogPosting" data={post} />

      <div className="py-16 sm:py-20 bg-[#070C18]">
        <ReadingModeArticle
          post={post}
          approvedComments={approvedComments}
          headings={headings}
        />
      </div>
    </PublicLayout>
  );
}
