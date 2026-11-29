'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  FileEdit,
  Plus,
  Trash2,
  Save,
  Eye,
  CheckCircle2,
  AlertCircle,
  Bold,
  Italic,
  Heading2,
  Heading3,
  Quote,
  List,
  Code,
  Image as ImageIcon,
  Sparkles,
  Calculator,
  Columns
} from 'lucide-react';
import { BlogPostItem } from '@/lib/types';

export default function AdminBlogPage() {
  const [posts, setPosts] = useState<BlogPostItem[]>([]);
  const [editingPost, setEditingPost] = useState<BlogPostItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [previewMode, setPreviewMode] = useState<'editor' | 'preview' | 'split'>('editor');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    fetch('/api/cms/blogPosts')
      .then((res) => res.json())
      .then((data) => {
        if (data.data) setPosts(data.data);
      })
      .catch(() => setError('Failed to load articles'))
      .finally(() => setLoading(false));
  }, []);

  const handleSaveAll = async (updatedPosts: BlogPostItem[]) => {
    setSaving(true);
    setMessage(null);
    setError(null);

    try {
      const res = await fetch('/api/cms/blogPosts', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedPosts),
      });

      if (!res.ok) throw new Error('Failed to update articles');
      setPosts(updatedPosts);
      setMessage('Blog articles successfully updated and synchronized.');
      setEditingPost(null);
    } catch (err: any) {
      setError(err.message || 'Error saving changes');
    } finally {
      setSaving(false);
    }
  };

  const createNewArticle = () => {
    const newArticle: BlogPostItem = {
      id: `post-${Date.now()}`,
      title: 'New Academic Article Title',
      slug: `new-article-${Date.now()}`,
      subtitle: 'Article subtitle or thematic focus',
      excerpt: 'Short executive summary of the article...',
      content: `## Introduction\n\nEnter introductory academic background here.\n\n## Theoretical & Analytical Framework\n\nDetail the methodological or quantitative approach.\n\n> [!NOTE]\n> Research highlight: Key analytical findings and managerial implications.\n\n## Conclusion & Future Directions\n\nSummarize practical and academic contributions.`,
      readingTimeMinutes: 5,
      categories: ['AI in Business'],
      tags: ['Research', 'Management'],
      author: 'Zohreh Amiri Sardari',
      status: 'draft',
      publishedAt: new Date().toISOString(),
    };
    setEditingPost(newArticle);
    setPreviewMode('editor');
  };

  const saveEditedPost = () => {
    if (!editingPost) return;
    const exists = posts.some((p) => p.id === editingPost.id);
    let updated: BlogPostItem[];
    if (exists) {
      updated = posts.map((p) => (p.id === editingPost.id ? editingPost : p));
    } else {
      updated = [editingPost, ...posts];
    }
    handleSaveAll(updated);
  };

  const deletePost = (id: string) => {
    if (confirm('Are you sure you want to delete this article?')) {
      const updated = posts.filter((p) => p.id !== id);
      handleSaveAll(updated);
    }
  };

  // Helper to insert markdown at cursor
  const insertMarkdown = (prefix: string, suffix: string = '', defaultText: string = '') => {
    if (!editingPost || !textareaRef.current) return;
    const textarea = textareaRef.current;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const text = editingPost.content;
    const selected = text.substring(start, end) || defaultText;

    const replacement = `${prefix}${selected}${suffix}`;
    const newContent = text.substring(0, start) + replacement + text.substring(end);

    setEditingPost({ ...editingPost, content: newContent });

    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(
        start + prefix.length,
        start + prefix.length + selected.length
      );
    }, 50);
  };

  const autoCalculateReadingTime = () => {
    if (!editingPost) return;
    const words = editingPost.content.trim().split(/\s+/).length;
    const minutes = Math.max(1, Math.ceil(words / 200));
    setEditingPost({ ...editingPost, readingTimeMinutes: minutes });
  };

  if (loading) {
    return <div className="text-slate-400 p-8">Loading articles manager...</div>;
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-cyan-400 block mb-1">
            CMS Content Collection
          </span>
          <h1 className="text-3xl font-serif font-bold text-slate-100 flex items-center space-x-2">
            <FileEdit className="w-7 h-7 text-cyan-400" />
            <span>Manage Blog &amp; Thought Leadership Articles</span>
          </h1>
        </div>

        <button
          onClick={createNewArticle}
          className="inline-flex items-center space-x-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white bg-cyan-700 hover:bg-cyan-600 rounded-lg shadow transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Write New Article</span>
        </button>
      </div>

      {message && (
        <div className="p-4 rounded-lg bg-emerald-950/80 border border-emerald-700/60 text-emerald-300 text-xs flex items-center space-x-2">
          <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
          <span>{message}</span>
        </div>
      )}

      {error && (
        <div className="p-4 rounded-lg bg-rose-950/80 border border-rose-700/60 text-rose-300 text-xs flex items-center space-x-2">
          <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
          <span>{error}</span>
        </div>
      )}

      {/* Editor Modal / Panel */}
      {editingPost && (
        <div className="p-8 rounded-2xl bg-[#0F172A] border-2 border-cyan-500/50 space-y-6 shadow-2xl">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <h3 className="font-serif text-xl font-bold text-slate-100">
              Article Content Editor
            </h3>
            <div className="flex items-center space-x-3">
              <button
                onClick={() => setEditingPost(null)}
                className="px-3 py-1.5 text-xs text-slate-400 hover:text-white"
              >
                Cancel
              </button>
              <button
                onClick={saveEditedPost}
                disabled={saving}
                className="inline-flex items-center space-x-1.5 px-5 py-2 text-xs font-semibold uppercase tracking-wider text-white bg-cyan-700 hover:bg-cyan-600 rounded-lg shadow"
              >
                <Save className="w-4 h-4" />
                <span>Save &amp; Update</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
                Article Title
              </label>
              <input
                type="text"
                value={editingPost.title}
                onChange={(e) => setEditingPost({ ...editingPost, title: e.target.value })}
                className="w-full px-3 py-2 text-sm bg-[#15203D] border border-slate-700 rounded text-slate-100"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
                URL Slug
              </label>
              <input
                type="text"
                value={editingPost.slug}
                onChange={(e) => setEditingPost({ ...editingPost, slug: e.target.value })}
                className="w-full px-3 py-2 text-sm bg-[#15203D] border border-slate-700 rounded text-slate-100 font-mono"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
                Publication Status
              </label>
              <select
                value={editingPost.status}
                onChange={(e) => setEditingPost({ ...editingPost, status: e.target.value as any })}
                className="w-full px-3 py-2 text-sm bg-[#15203D] border border-slate-700 rounded text-slate-100"
              >
                <option value="published">Published</option>
                <option value="draft">Draft</option>
              </select>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
                  Estimated Reading Time (Min)
                </label>
                <button
                  type="button"
                  onClick={autoCalculateReadingTime}
                  className="inline-flex items-center space-x-1 text-[11px] text-cyan-400 hover:text-cyan-300"
                  title="Auto-calculate from word count"
                >
                  <Calculator className="w-3 h-3" />
                  <span>Auto-calculate</span>
                </button>
              </div>
              <input
                type="number"
                value={editingPost.readingTimeMinutes}
                onChange={(e) => setEditingPost({ ...editingPost, readingTimeMinutes: parseInt(e.target.value) || 5 })}
                className="w-full px-3 py-2 text-sm bg-[#15203D] border border-slate-700 rounded text-slate-100"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
                Author Attribution
              </label>
              <input
                type="text"
                value={editingPost.author}
                onChange={(e) => setEditingPost({ ...editingPost, author: e.target.value })}
                className="w-full px-3 py-2 text-sm bg-[#15203D] border border-slate-700 rounded text-slate-100"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
              Article Excerpt / Abstract
            </label>
            <textarea
              rows={2}
              value={editingPost.excerpt}
              onChange={(e) => setEditingPost({ ...editingPost, excerpt: e.target.value })}
              className="w-full px-3 py-2 text-sm bg-[#15203D] border border-slate-700 rounded text-slate-100"
            />
          </div>

          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
                Article Body (Academic Markdown)
              </label>

              {/* View Switcher Tabs */}
              <div className="flex items-center space-x-1 bg-[#15203D] p-1 rounded-lg border border-slate-700 text-xs">
                <button
                  type="button"
                  onClick={() => setPreviewMode('editor')}
                  className={`px-3 py-1 rounded transition-colors ${
                    previewMode === 'editor' ? 'bg-cyan-700 text-white font-semibold' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Source Editor
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewMode('split')}
                  className={`hidden md:inline-flex items-center space-x-1 px-3 py-1 rounded transition-colors ${
                    previewMode === 'split' ? 'bg-cyan-700 text-white font-semibold' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Columns className="w-3 h-3" />
                  <span>Split View</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewMode('preview')}
                  className={`inline-flex items-center space-x-1 px-3 py-1 rounded transition-colors ${
                    previewMode === 'preview' ? 'bg-cyan-700 text-white font-semibold' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Eye className="w-3 h-3" />
                  <span>Live Preview</span>
                </button>
              </div>
            </div>

            {/* Markdown Helper Toolbar */}
            {previewMode !== 'preview' && (
              <div className="flex flex-wrap items-center gap-1 p-2 bg-[#15203D] border border-slate-700 border-b-0 rounded-t-lg text-xs text-slate-300">
                <button
                  type="button"
                  onClick={() => insertMarkdown('**', '**', 'bold text')}
                  className="p-1.5 hover:bg-slate-700/60 rounded"
                  title="Bold"
                >
                  <Bold className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => insertMarkdown('*', '*', 'italic text')}
                  className="p-1.5 hover:bg-slate-700/60 rounded"
                  title="Italic"
                >
                  <Italic className="w-3.5 h-3.5" />
                </button>
                <span className="w-px h-4 bg-slate-700 mx-1" />
                <button
                  type="button"
                  onClick={() => insertMarkdown('## ', '', 'Section Heading')}
                  className="p-1.5 hover:bg-slate-700/60 rounded flex items-center font-bold text-[11px]"
                  title="Heading 2"
                >
                  <Heading2 className="w-3.5 h-3.5 mr-0.5" />
                </button>
                <button
                  type="button"
                  onClick={() => insertMarkdown('### ', '', 'Subsection Heading')}
                  className="p-1.5 hover:bg-slate-700/60 rounded flex items-center font-bold text-[11px]"
                  title="Heading 3"
                >
                  <Heading3 className="w-3.5 h-3.5 mr-0.5" />
                </button>
                <span className="w-px h-4 bg-slate-700 mx-1" />
                <button
                  type="button"
                  onClick={() => insertMarkdown('> ', '', 'Academic citation or quote')}
                  className="p-1.5 hover:bg-slate-700/60 rounded"
                  title="Blockquote"
                >
                  <Quote className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => insertMarkdown('- ', '', 'List item')}
                  className="p-1.5 hover:bg-slate-700/60 rounded"
                  title="Bullet List"
                >
                  <List className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => insertMarkdown('`', '`', 'code')}
                  className="p-1.5 hover:bg-slate-700/60 rounded"
                  title="Inline Code"
                >
                  <Code className="w-3.5 h-3.5" />
                </button>
                <span className="w-px h-4 bg-slate-700 mx-1" />
                <button
                  type="button"
                  onClick={() => insertMarkdown('> [!NOTE]\n> ', '', 'Key empirical finding or managerial note.')}
                  className="px-2 py-1 hover:bg-slate-700/60 rounded text-[11px] font-mono text-cyan-300"
                  title="Callout Box"
                >
                  [!NOTE]
                </button>
                <button
                  type="button"
                  onClick={() => insertMarkdown('$$', '$$', 'E = mc^2')}
                  className="px-2 py-1 hover:bg-slate-700/60 rounded text-[11px] font-mono text-cyan-300"
                  title="Math Formula"
                >
                  Math $$
                </button>
                <button
                  type="button"
                  onClick={() => insertMarkdown('![Image description](', ')', '/uploads/diagram.png')}
                  className="p-1.5 hover:bg-slate-700/60 rounded"
                  title="Insert Uploaded Image"
                >
                  <ImageIcon className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            {/* Split / Editor / Preview View Container */}
            <div className={`grid gap-4 ${previewMode === 'split' ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1'}`}>
              {/* Editor Pane */}
              {previewMode !== 'preview' && (
                <textarea
                  ref={textareaRef}
                  rows={16}
                  value={editingPost.content}
                  onChange={(e) => setEditingPost({ ...editingPost, content: e.target.value })}
                  className={`w-full p-4 text-sm bg-[#15203D] border border-slate-700 text-slate-100 font-mono leading-relaxed focus:outline-none focus:border-cyan-500 ${
                    previewMode === 'split' ? 'rounded-lg' : 'rounded-b-lg'
                  }`}
                  placeholder="Draft your academic manuscript in markdown..."
                />
              )}

              {/* Preview Pane */}
              {previewMode !== 'editor' && (
                <div className="p-6 rounded-lg bg-[#0B132B] border border-slate-700 overflow-y-auto max-h-[500px]">
                  <div className="text-[10px] uppercase font-mono tracking-wider text-cyan-400 mb-4 pb-2 border-b border-slate-800">
                    Live Rendering Preview
                  </div>
                  <div className="prose-academic text-slate-300 whitespace-pre-line leading-relaxed text-sm">
                    {editingPost.content}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Articles Table */}
      <div className="p-6 rounded-2xl bg-[#0F172A] border border-[#1E293B] shadow-xl overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-slate-800 text-slate-400 font-semibold uppercase tracking-wider">
              <th className="py-3 px-4">Title</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4">Categories</th>
              <th className="py-3 px-4">Published Date</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {posts.map((post) => (
              <tr key={post.id} className="hover:bg-[#15203D]/50 transition-colors">
                <td className="py-3.5 px-4 font-semibold text-slate-100">
                  {post.title}
                </td>
                <td className="py-3.5 px-4">
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-mono capitalize ${
                      post.status === 'published'
                        ? 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                        : 'bg-amber-950 text-amber-300 border border-amber-800'
                    }`}
                  >
                    {post.status}
                  </span>
                </td>
                <td className="py-3.5 px-4 text-slate-400">
                  {post.categories.join(', ')}
                </td>
                <td className="py-3.5 px-4 text-slate-400 font-mono">
                  {new Date(post.publishedAt).toLocaleDateString()}
                </td>
                <td className="py-3.5 px-4 text-right space-x-2">
                  <button
                    onClick={() => setEditingPost(post)}
                    className="text-cyan-400 hover:text-cyan-300 font-semibold"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => deletePost(post.id)}
                    className="text-rose-400 hover:text-rose-300 font-semibold"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
