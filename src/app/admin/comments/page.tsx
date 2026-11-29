'use client';

import React, { useState, useEffect } from 'react';
import { MessageSquare, Check, X, ShieldAlert, CornerDownRight, CheckCircle2 } from 'lucide-react';
import { CommentItem } from '@/lib/types';

export default function AdminCommentsPage() {
  const [comments, setComments] = useState<CommentItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [replyText, setReplyText] = useState<{ [id: string]: string }>({});
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/comments')
      .then((res) => res.json())
      .then((data) => {
        if (data.comments) setComments(data.comments);
      })
      .finally(() => setLoading(false));
  }, []);

  const updateStatus = async (commentId: string, status: CommentItem['status'], adminReply?: string) => {
    try {
      const res = await fetch('/api/comments', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ commentId, status, adminReply }),
      });

      if (res.ok) {
        setComments(
          comments.map((c) =>
            c.id === commentId ? { ...c, status, adminReply: adminReply ?? c.adminReply } : c
          )
        );
        setMessage(`Comment status updated to ${status}.`);
      }
    } catch (e) {
      console.error(e);
    }
  };

  if (loading) {
    return <div className="text-slate-400 p-8">Loading moderation queue...</div>;
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between border-b border-slate-800 pb-6">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-cyan-400 block mb-1">
            CMS Moderation
          </span>
          <h1 className="text-3xl font-serif font-bold text-slate-100 flex items-center space-x-2">
            <MessageSquare className="w-7 h-7 text-rose-400" />
            <span>Comments Moderation Queue</span>
          </h1>
        </div>
      </div>

      {message && (
        <div className="p-4 rounded-lg bg-emerald-950/80 border border-emerald-700/60 text-emerald-300 text-xs flex items-center space-x-2">
          <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
          <span>{message}</span>
        </div>
      )}

      <div className="space-y-6">
        {comments.map((c) => (
          <div
            key={c.id}
            className="p-6 rounded-2xl bg-[#0F172A] border border-[#1E293B] space-y-4 shadow-xl"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
              <div>
                <span className="font-semibold text-slate-100 text-sm">{c.authorName}</span>
                <span className="text-xs text-slate-400 ml-2">({c.authorEmail})</span>
                <span className="text-xs text-cyan-400 font-mono block">On: {c.postTitle}</span>
              </div>
              <div className="flex items-center space-x-2">
                <span
                  className={`px-2.5 py-0.5 rounded text-xs font-mono capitalize ${
                    c.status === 'approved'
                      ? 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                      : c.status === 'pending'
                      ? 'bg-amber-950 text-amber-300 border border-amber-800'
                      : 'bg-rose-950 text-rose-300 border border-rose-800'
                  }`}
                >
                  Status: {c.status}
                </span>
              </div>
            </div>

            <p className="text-sm text-slate-300 leading-relaxed bg-[#0B132B] p-4 rounded-lg border border-slate-800">
              {c.content}
            </p>

            {c.adminReply && (
              <div className="p-3 rounded-lg bg-[#15203D] border-l-2 border-cyan-400 text-xs text-slate-300 space-y-1">
                <span className="font-semibold text-cyan-300 block">Current Author Response:</span>
                <p>{c.adminReply}</p>
              </div>
            )}

            {/* Moderation Controls */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => updateStatus(c.id, 'approved')}
                  className="inline-flex items-center space-x-1 px-3 py-1.5 rounded bg-emerald-900/80 hover:bg-emerald-800 text-emerald-200 text-xs font-medium"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>Approve</span>
                </button>
                <button
                  onClick={() => updateStatus(c.id, 'rejected')}
                  className="inline-flex items-center space-x-1 px-3 py-1.5 rounded bg-rose-950/80 hover:bg-rose-900 text-rose-300 text-xs font-medium"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Reject</span>
                </button>
                <button
                  onClick={() => updateStatus(c.id, 'spam')}
                  className="inline-flex items-center space-x-1 px-3 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium"
                >
                  <ShieldAlert className="w-3.5 h-3.5" />
                  <span>Mark Spam</span>
                </button>
              </div>

              {/* Reply Box */}
              <div className="flex items-center space-x-2 flex-1 sm:max-w-md">
                <input
                  type="text"
                  placeholder="Author reply..."
                  value={replyText[c.id] || ''}
                  onChange={(e) => setReplyText({ ...replyText, [c.id]: e.target.value })}
                  className="w-full px-3 py-1.5 text-xs bg-[#15203D] border border-slate-700 rounded text-slate-100"
                />
                <button
                  onClick={() => {
                    if (replyText[c.id]) {
                      updateStatus(c.id, 'approved', replyText[c.id]);
                      setReplyText({ ...replyText, [c.id]: '' });
                    }
                  }}
                  className="px-3 py-1.5 text-xs bg-cyan-700 hover:bg-cyan-600 text-white rounded font-medium shrink-0"
                >
                  Post Reply
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
