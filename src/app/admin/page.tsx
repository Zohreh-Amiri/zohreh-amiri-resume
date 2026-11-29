import React from 'react';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getCurrentAdminUser } from '@/lib/auth';
import { getDatabase } from '@/lib/db';
import {
  FileText,
  BookOpen,
  FolderGit2,
  Image as ImageIcon,
  MessageSquare,
  Inbox,
  User,
  Settings,
  Plus,
  ArrowRight,
  TrendingUp,
  ShieldCheck,
} from 'lucide-react';

export default async function AdminDashboardPage() {
  const user = await getCurrentAdminUser();

  if (!user) {
    redirect('/admin/login');
  }

  const db = getDatabase();
  const { blogPosts, publications, projects, media, comments, inquiries } = db;

  const publishedPostsCount = blogPosts.filter((p) => p.status === 'published').length;
  const draftPostsCount = blogPosts.filter((p) => p.status === 'draft').length;
  const pendingCommentsCount = comments.filter((c) => c.status === 'pending').length;
  const unreadInquiriesCount = inquiries.filter((i) => !i.isRead).length;

  const stats = [
    { label: 'Published Articles', value: publishedPostsCount, sub: `${draftPostsCount} Drafts`, icon: FileText, color: 'text-cyan-400', href: '/admin/blog' },
    { label: 'Peer-Reviewed Pubs', value: publications.length, sub: '100+ Citations', icon: BookOpen, color: 'text-emerald-400', href: '/admin/publications' },
    { label: 'Portfolio Projects', value: projects.length, sub: 'Funded & Academic', icon: FolderGit2, color: 'text-blue-400', href: '/admin/projects' },
    { label: 'Media Assets', value: media.length, sub: 'Diagrams & PDFs', icon: ImageIcon, color: 'text-amber-400', href: '/admin/media' },
    { label: 'Pending Comments', value: pendingCommentsCount, sub: 'Needs Moderation', icon: MessageSquare, color: 'text-rose-400', href: '/admin/comments' },
    { label: 'Inquiries Received', value: inquiries.length, sub: `${unreadInquiriesCount} Unread`, icon: Inbox, color: 'text-indigo-400', href: '/admin/inquiries' },
  ];

  return (
    <div className="space-y-8">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-cyan-400 block mb-1">
            Integrated Payload CMS Control Panel
          </span>
          <h1 className="text-3xl font-serif font-bold text-slate-100">
            Welcome, {user.name}
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Role: <span className="text-cyan-300 font-mono capitalize">{user.role}</span> &bull; Production Database Active &bull; Automated Backup Scheduled
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <Link
            href="/admin/blog"
            className="inline-flex items-center space-x-2 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white bg-cyan-700 hover:bg-cyan-600 rounded-lg shadow transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>New Blog Article</span>
          </Link>
          <Link
            href="/"
            target="_blank"
            className="inline-flex items-center space-x-2 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-slate-300 bg-[#15203D] hover:bg-[#1C2541] border border-slate-700 rounded-lg transition-all"
          >
            <span>Live Site</span>
          </Link>
        </div>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <Link
              key={i}
              href={stat.href}
              className="p-6 rounded-2xl bg-[#0F172A] border border-[#1E293B] hover:border-cyan-500/50 transition-all group flex items-start justify-between shadow-md"
            >
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 block">
                  {stat.label}
                </span>
                <span className="text-3xl font-serif font-bold text-slate-100 mt-2 block group-hover:text-cyan-300 transition-colors">
                  {stat.value}
                </span>
                <span className="text-xs text-slate-400 mt-1 block">
                  {stat.sub}
                </span>
              </div>
              <div className={`p-3 rounded-xl bg-[#0B132B] border border-slate-800 ${stat.color}`}>
                <Icon className="w-6 h-6" />
              </div>
            </Link>
          );
        })}
      </div>

      {/* Quick Action Hub */}
      <div className="p-8 rounded-2xl bg-[#0F172A] border border-[#1E293B] space-y-6 shadow-lg">
        <h3 className="font-serif text-xl font-bold text-slate-100 border-b border-slate-800 pb-4">
          Direct Content Operations
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
          <Link
            href="/admin/bio"
            className="p-4 rounded-xl bg-[#0B132B] border border-slate-800 hover:border-cyan-500/50 transition-colors flex items-center space-x-3 text-slate-200"
          >
            <User className="w-5 h-5 text-cyan-400 shrink-0" />
            <div>
              <span className="font-semibold block text-slate-100">Biography &amp; Profile</span>
              <span className="text-slate-400 text-[11px]">Edit credentials &amp; narrative</span>
            </div>
          </Link>

          <Link
            href="/admin/publications"
            className="p-4 rounded-xl bg-[#0B132B] border border-slate-800 hover:border-cyan-500/50 transition-colors flex items-center space-x-3 text-slate-200"
          >
            <BookOpen className="w-5 h-5 text-emerald-400 shrink-0" />
            <div>
              <span className="font-semibold block text-slate-100">Publications</span>
              <span className="text-slate-400 text-[11px]">Update citations &amp; DOIs</span>
            </div>
          </Link>

          <Link
            href="/admin/media"
            className="p-4 rounded-xl bg-[#0B132B] border border-slate-800 hover:border-cyan-500/50 transition-colors flex items-center space-x-3 text-slate-200"
          >
            <ImageIcon className="w-5 h-5 text-amber-400 shrink-0" />
            <div>
              <span className="font-semibold block text-slate-100">Media &amp; Documents</span>
              <span className="text-slate-400 text-[11px]">Upload diagrams, PDFs &amp; videos</span>
            </div>
          </Link>

          <Link
            href="/admin/settings"
            className="p-4 rounded-xl bg-[#0B132B] border border-slate-800 hover:border-cyan-500/50 transition-colors flex items-center space-x-3 text-slate-200"
          >
            <Settings className="w-5 h-5 text-indigo-400 shrink-0" />
            <div>
              <span className="font-semibold block text-slate-100">Global Settings &amp; SEO</span>
              <span className="text-slate-400 text-[11px]">Meta tags, social links &amp; email</span>
            </div>
          </Link>
        </div>
      </div>

      {/* Moderation & Inquiries Split View */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Pending Comments */}
        <div className="p-6 rounded-2xl bg-[#0F172A] border border-[#1E293B] space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h4 className="font-serif text-lg font-bold text-slate-100 flex items-center space-x-2">
              <MessageSquare className="w-5 h-5 text-rose-400" />
              <span>Pending Comments Queue</span>
            </h4>
            <Link href="/admin/comments" className="text-xs text-cyan-400 hover:underline">
              View All
            </Link>
          </div>

          <div className="space-y-3">
            {comments.slice(0, 3).map((c) => (
              <div key={c.id} className="p-3.5 rounded-lg bg-[#0B132B] border border-slate-800 text-xs space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-slate-200">{c.authorName}</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-mono capitalize ${c.status === 'approved' ? 'bg-emerald-950 text-emerald-300' : 'bg-amber-950 text-amber-300'}`}>
                    {c.status}
                  </span>
                </div>
                <p className="text-slate-300 line-clamp-2">{c.content}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Inquiries */}
        <div className="p-6 rounded-2xl bg-[#0F172A] border border-[#1E293B] space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h4 className="font-serif text-lg font-bold text-slate-100 flex items-center space-x-2">
              <Inbox className="w-5 h-5 text-indigo-400" />
              <span>Recent Contact Inquiries</span>
            </h4>
            <Link href="/admin/inquiries" className="text-xs text-cyan-400 hover:underline">
              View All
            </Link>
          </div>

          <div className="space-y-3">
            {inquiries.slice(0, 3).map((inq) => (
              <div key={inq.id} className="p-3.5 rounded-lg bg-[#0B132B] border border-slate-800 text-xs space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-slate-200">{inq.name}</span>
                  <span className="text-[10px] text-cyan-400 font-mono">{inq.category}</span>
                </div>
                <p className="text-slate-300 font-medium line-clamp-1">{inq.subject}</p>
                <p className="text-slate-400 line-clamp-2">{inq.message}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
