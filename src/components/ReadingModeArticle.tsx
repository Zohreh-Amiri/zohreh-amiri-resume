'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { BlogPostItem, CommentItem } from '@/lib/types';
import CommentSection from '@/components/CommentSection';
import {
  ArrowLeft,
  Calendar,
  Clock,
  User,
  BookOpen,
  Share2,
  Maximize2,
  Minimize2,
  Type,
  Check,
} from 'lucide-react';

interface ReadingModeArticleProps {
  post: BlogPostItem;
  approvedComments: CommentItem[];
  headings: string[];
}

export default function ReadingModeArticle({
  post,
  approvedComments,
  headings,
}: ReadingModeArticleProps) {
  const [distractionFree, setDistractionFree] = useState(false);
  const [fontSize, setFontSize] = useState<'normal' | 'large' | 'xl'>('normal');
  const [copiedShare, setCopiedShare] = useState(false);

  const fontSizeClasses = {
    normal: 'text-base',
    large: 'text-lg',
    xl: 'text-xl',
  };

  const handleShare = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2500);
    }
  };

  return (
    <div className={`transition-all duration-300 ${distractionFree ? 'bg-[#050811] min-h-screen py-10' : ''}`}>
      <div className={`mx-auto px-4 sm:px-6 transition-all duration-300 ${distractionFree ? 'max-w-3xl' : 'max-w-4xl'}`}>
        {/* Navigation & Controls Bar */}
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-800">
          <Link
            href="/blog"
            className="inline-flex items-center space-x-2 text-xs font-semibold text-cyan-400 hover:text-cyan-300"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Articles</span>
          </Link>

          <div className="flex items-center space-x-3 text-xs">
            {/* Font Size Toggle */}
            <div className="flex items-center bg-[#15203D] rounded-lg p-1 border border-slate-700">
              <button
                onClick={() => setFontSize('normal')}
                className={`px-2 py-0.5 rounded ${fontSize === 'normal' ? 'bg-cyan-700 text-white font-bold' : 'text-slate-400'}`}
                title="Normal font size"
              >
                A
              </button>
              <button
                onClick={() => setFontSize('large')}
                className={`px-2 py-0.5 rounded ${fontSize === 'large' ? 'bg-cyan-700 text-white font-bold' : 'text-slate-400'}`}
                title="Large font size"
              >
                A+
              </button>
            </div>

            {/* Distraction Free Toggle */}
            <button
              onClick={() => setDistractionFree(!distractionFree)}
              className="inline-flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-[#15203D] hover:bg-[#1C2541] border border-slate-700 text-slate-300 transition-colors"
              title="Toggle Distraction-Free Reading Mode"
            >
              {distractionFree ? <Minimize2 className="w-3.5 h-3.5 text-cyan-400" /> : <Maximize2 className="w-3.5 h-3.5 text-cyan-400" />}
              <span className="hidden sm:inline">{distractionFree ? 'Standard View' : 'Focus Reading'}</span>
            </button>

            {/* Share Link */}
            <button
              onClick={handleShare}
              className="inline-flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-[#15203D] hover:bg-[#1C2541] border border-slate-700 text-slate-300 transition-colors"
            >
              {copiedShare ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-300">Link Copied!</span>
                </>
              ) : (
                <>
                  <Share2 className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Share</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Article Body */}
        <article className="p-8 sm:p-12 rounded-2xl bg-[#0F172A] border border-[#1E293B] shadow-2xl space-y-8">
          {/* Header */}
          <div className="border-b border-slate-800 pb-8 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              {post.categories.map((c, i) => (
                <span
                  key={i}
                  className="text-xs font-semibold px-2.5 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800"
                >
                  {c}
                </span>
              ))}
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-100 leading-tight">
              {post.title}
            </h1>

            {post.subtitle && (
              <p className="font-serif text-lg sm:text-xl text-cyan-300 italic">
                {post.subtitle}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-6 pt-2 text-xs text-slate-400">
              <span className="flex items-center space-x-1.5">
                <User className="w-3.5 h-3.5 text-cyan-400" />
                <span className="font-medium text-slate-200">{post.author}</span>
              </span>
              <span className="flex items-center space-x-1.5">
                <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                <span>
                  {new Date(post.publishedAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </span>
              </span>
              <span className="flex items-center space-x-1.5">
                <Clock className="w-3.5 h-3.5 text-cyan-400" />
                <span>{post.readingTimeMinutes} min read</span>
              </span>
            </div>
          </div>

          {/* Table of Contents */}
          {headings.length > 0 && !distractionFree && (
            <div className="my-8 p-6 rounded-xl bg-[#0B132B] border border-slate-800">
              <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-400 mb-3 flex items-center space-x-2">
                <BookOpen className="w-4 h-4" />
                <span>Table of Contents</span>
              </h4>
              <ul className="space-y-1.5 text-xs text-slate-300">
                {headings.map((h, i) => (
                  <li key={i} className="flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-500" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Article Markdown Rendering with Adjustable Font Size */}
          <div className={`prose-academic text-slate-300 whitespace-pre-line leading-relaxed ${fontSizeClasses[fontSize]}`}>
            {post.content}
          </div>

          {/* Tags */}
          {post.tags && post.tags.length > 0 && (
            <div className="mt-12 pt-6 border-t border-slate-800 flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider mr-2">
                Tags:
              </span>
              {post.tags.map((tag, i) => (
                <span
                  key={i}
                  className="text-xs px-3 py-1 rounded bg-[#0B132B] text-slate-300 border border-slate-800"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          {/* Interactive Comment Section */}
          <CommentSection
            postId={post.id}
            postTitle={post.title}
            initialComments={approvedComments}
          />
        </article>
      </div>
    </div>
  );
}
