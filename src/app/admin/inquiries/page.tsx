'use client';

import React, { useState, useEffect } from 'react';
import { Inbox, Mail, CheckCircle2, Calendar, User, Clock } from 'lucide-react';
import { ContactInquiry } from '@/lib/types';

export default function AdminInquiriesPage() {
  const [inquiries, setInquiries] = useState<ContactInquiry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/cms/inquiries')
      .then((res) => res.json())
      .then((data) => {
        if (data.data) setInquiries(data.data);
      })
      .finally(() => setLoading(false));
  }, []);

  const markAsRead = async (id: string) => {
    const updated = inquiries.map((inq) => (inq.id === id ? { ...inq, isRead: true } : inq));
    setInquiries(updated);
    try {
      await fetch('/api/cms/inquiries', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updated),
      });
    } catch (e) {
      console.error(e);
    }
  };

  if (loading) {
    return <div className="text-slate-400 p-8">Loading inquiries inbox...</div>;
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between border-b border-slate-800 pb-6">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-cyan-400 block mb-1">
            CMS Inquiries
          </span>
          <h1 className="text-3xl font-serif font-bold text-slate-100 flex items-center space-x-2">
            <Inbox className="w-7 h-7 text-indigo-400" />
            <span>Collaboration &amp; Networking Inquiries</span>
          </h1>
        </div>
      </div>

      <div className="space-y-6">
        {inquiries.length === 0 ? (
          <p className="text-sm text-slate-400 italic">No inquiries received yet.</p>
        ) : (
          inquiries.map((inq) => (
            <div
              key={inq.id}
              className={`p-6 sm:p-8 rounded-2xl bg-[#0F172A] border transition-all space-y-4 shadow-xl ${
                inq.isRead ? 'border-[#1E293B]' : 'border-cyan-500/60 bg-[#15203D]/60'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                <div className="flex items-center space-x-2">
                  <span className="text-xs font-mono px-2.5 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800">
                    {inq.category}
                  </span>
                  {!inq.isRead && (
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-800 font-bold uppercase">
                      New
                    </span>
                  )}
                </div>
                <span className="text-xs text-slate-400 font-mono">
                  {new Date(inq.createdAt).toLocaleString()}
                </span>
              </div>

              <div>
                <h3 className="font-serif text-xl font-bold text-slate-100">
                  {inq.subject}
                </h3>
                <p className="text-xs text-cyan-400 mt-1">
                  From: <strong className="text-slate-200">{inq.name}</strong> ({inq.email})
                </p>
              </div>

              <p className="text-sm text-slate-300 leading-relaxed bg-[#0B132B] p-4 rounded-lg border border-slate-800 whitespace-pre-line">
                {inq.message}
              </p>

              <div className="pt-2 flex items-center justify-between text-xs">
                {!inq.isRead && (
                  <button
                    onClick={() => markAsRead(inq.id)}
                    className="text-cyan-400 hover:text-cyan-300 font-semibold"
                  >
                    Mark as Read
                  </button>
                )}
                <a
                  href={`mailto:${inq.email}?subject=Re: ${encodeURIComponent(inq.subject)}`}
                  className="px-4 py-2 rounded bg-cyan-700 hover:bg-cyan-600 text-white font-semibold ml-auto"
                >
                  Reply via Email
                </a>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
