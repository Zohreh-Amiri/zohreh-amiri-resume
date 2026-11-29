'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { BlogPostItem } from '@/lib/types';
import { Search, Clock, ArrowRight } from 'lucide-react';

interface BlogFilterProps {
  initialPosts: BlogPostItem[];
}

export default function BlogFilter({ initialPosts }: BlogFilterProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'AI in Business', 'Strategic Management', 'Business Analytics', 'Research Methodology', 'Digital Transformation'];

  const filteredPosts = initialPosts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat =
      selectedCategory === 'All' || post.categories.includes(selectedCategory);
    return matchesSearch && matchesCat;
  });

  return (
    <div>
      {/* Search and Category Filter Controls */}
      <div className="mb-12 space-y-6">
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-4 top-3.5 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search articles by title, keyword, or concept..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-11 pr-4 py-3 text-sm bg-[#0F172A] border border-[#1E293B] rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
            />
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                selectedCategory === cat
                  ? 'bg-cyan-700 text-white font-semibold shadow'
                  : 'bg-[#0F172A] text-slate-400 hover:text-white border border-[#1E293B]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredPosts.map((post) => (
          <article
            key={post.id}
            className="flex flex-col justify-between p-8 rounded-2xl bg-[#0F172A] border border-[#1E293B] hover:border-cyan-500/50 transition-all duration-300 group shadow-lg"
          >
            <div>
              <div className="flex items-center justify-between text-xs text-slate-400 mb-4">
                <span className="font-mono text-cyan-400 flex items-center space-x-1">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{post.readingTimeMinutes} min read</span>
                </span>
                <span>
                  {new Date(post.publishedAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                  })}
                </span>
              </div>

              <h3 className="font-serif text-2xl font-bold text-slate-100 group-hover:text-cyan-300 transition-colors leading-snug">
                <Link href={`/blog/${post.slug}`}>
                  {post.title}
                </Link>
              </h3>

              {post.subtitle && (
                <p className="mt-2 text-xs font-serif italic text-cyan-300/80 line-clamp-2">
                  {post.subtitle}
                </p>
              )}

              <p className="mt-4 text-xs sm:text-sm text-slate-300 leading-relaxed line-clamp-3">
                {post.excerpt}
              </p>
            </div>

            <div className="pt-6 mt-6 border-t border-[#1C2541] flex items-center justify-between">
              <div className="flex flex-wrap gap-1">
                {post.categories.slice(0, 1).map((cat, i) => (
                  <span key={i} className="text-[10px] px-2 py-0.5 rounded bg-[#1C2541] text-slate-300 font-mono">
                    {cat}
                  </span>
                ))}
              </div>

              <Link
                href={`/blog/${post.slug}`}
                className="inline-flex items-center space-x-1.5 text-xs font-semibold text-cyan-400 hover:text-cyan-300"
              >
                <span>Read Article</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </article>
        ))}
      </div>

      {filteredPosts.length === 0 && (
        <div className="py-16 text-center text-slate-400">
          <p>No articles match your search criteria. Please adjust your keywords or category filter.</p>
        </div>
      )}
    </div>
  );
}
