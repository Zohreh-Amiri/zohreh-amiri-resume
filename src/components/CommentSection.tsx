'use client';

import React, { useState } from 'react';
import { MessageSquare, Send, CheckCircle, ShieldAlert, CornerDownRight } from 'lucide-react';
import { CommentItem } from '@/lib/types';

interface CommentSectionProps {
  postId: string;
  postTitle: string;
  initialComments: CommentItem[];
}

export default function CommentSection({
  postId,
  postTitle,
  initialComments,
}: CommentSectionProps) {
  const [comments, setComments] = useState<CommentItem[]>(initialComments);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [content, setContent] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    setError(null);

    try {
      const res = await fetch('/api/comments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          postId,
          postTitle,
          authorName: name,
          authorEmail: email,
          content,
          honeypot,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit comment');
      }

      setMessage(data.message);
      setName('');
      setEmail('');
      setContent('');
    } catch (err: any) {
      setError(err.message || 'An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-16 pt-12 border-t border-[#1C2541]">
      <div className="flex items-center space-x-3 mb-8">
        <MessageSquare className="w-5 h-5 text-cyan-400" />
        <h3 className="font-serif text-2xl font-bold text-slate-100">
          Academic Discussion &amp; Comments ({comments.length})
        </h3>
      </div>

      {/* Comment List */}
      <div className="space-y-6 mb-12">
        {comments.length === 0 ? (
          <p className="text-sm italic text-slate-400">
            No published comments yet. Be the first to share an academic perspective.
          </p>
        ) : (
          comments.map((comment) => (
            <div
              key={comment.id}
              className="p-5 rounded-lg bg-[#0F172A] border border-[#1E293B] space-y-3"
            >
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-semibold text-slate-200 text-sm">
                    {comment.authorName}
                  </span>
                  <span className="ml-2 text-xs text-slate-500">
                    {new Date(comment.createdAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </span>
                </div>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-line">
                {comment.content}
              </p>

              {/* Administrator Response */}
              {comment.adminReply && (
                <div className="mt-3 pl-4 border-l-2 border-cyan-500 bg-[#0B132B]/80 p-3 rounded-r-md">
                  <div className="flex items-center space-x-1.5 text-xs text-cyan-400 font-semibold mb-1">
                    <CornerDownRight className="w-3.5 h-3.5" />
                    <span>Zohreh Amiri Sardari (Author Response):</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {comment.adminReply}
                  </p>
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {/* Submission Form */}
      <div className="p-6 rounded-xl bg-[#0B132B] border border-[#1C2541]">
        <h4 className="font-serif text-lg font-bold text-slate-100 mb-2">
          Join the Conversation
        </h4>
        <p className="text-xs text-slate-400 mb-6">
          To maintain high academic standards and privacy, all comments are pre-moderated. Your email will remain private and never be displayed publicly.
        </p>

        {message && (
          <div className="mb-6 p-4 rounded-md bg-emerald-950/60 border border-emerald-700/60 text-emerald-300 text-xs flex items-center space-x-2">
            <CheckCircle className="w-4 h-4 shrink-0 text-emerald-400" />
            <span>{message}</span>
          </div>
        )}

        {error && (
          <div className="mb-6 p-4 rounded-md bg-rose-950/60 border border-rose-700/60 text-rose-300 text-xs flex items-center space-x-2">
            <ShieldAlert className="w-4 h-4 shrink-0 text-rose-400" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Honeypot field for bot spam prevention */}
          <input
            type="text"
            name="academic_verification_field"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
            className="hidden"
            tabIndex={-1}
            autoComplete="off"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Your Name / Academic Title *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Dr. Jane Smith / Research Associate"
                className="w-full px-3 py-2 text-sm bg-[#15203D] border border-slate-700 rounded text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Your Email Address * (Kept Confidential)
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@institution.edu"
                className="w-full px-3 py-2 text-sm bg-[#15203D] border border-slate-700 rounded text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">
              Comment / Academic Reflection *
            </label>
            <textarea
              required
              rows={4}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Share constructive feedback, methodological notes, or related literature insights..."
              className="w-full px-3 py-2 text-sm bg-[#15203D] border border-slate-700 rounded text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center space-x-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white bg-cyan-700 hover:bg-cyan-600 disabled:opacity-50 rounded shadow transition-all"
          >
            <Send className="w-3.5 h-3.5" />
            <span>{loading ? 'Submitting...' : 'Submit for Moderation'}</span>
          </button>
        </form>
      </div>
    </div>
  );
}
