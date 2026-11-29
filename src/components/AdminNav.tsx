'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  User,
  GraduationCap,
  Briefcase,
  BookOpen,
  FolderGit2,
  Cpu,
  FileEdit,
  MessageSquare,
  Image,
  Inbox,
  Settings,
  LogOut,
  ExternalLink,
} from 'lucide-react';

interface AdminNavProps {
  user?: {
    name: string;
    email: string;
    role: string;
  };
}

export default function AdminNav({ user }: AdminNavProps) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      router.push('/admin/login');
      router.refresh();
    } catch (e) {
      console.error('Logout error:', e);
    }
  };

  const navItems = [
    { label: 'CMS Dashboard', href: '/admin', icon: LayoutDashboard },
    { label: 'Biography & Identity', href: '/admin/bio', icon: User },
    { label: 'Academic & Education', href: '/admin/education', icon: GraduationCap },
    { label: 'Professional Experience', href: '/admin/experience', icon: Briefcase },
    { label: 'Publications & Citations', href: '/admin/publications', icon: BookOpen },
    { label: 'Research Projects & Agenda', href: '/admin/research-projects', icon: FolderGit2 },
    { label: 'Portfolio Projects', href: '/admin/projects', icon: FolderGit2 },
    { label: 'Skills & Competencies', href: '/admin/skills', icon: Cpu },
    { label: 'Blog & Thought Leadership', href: '/admin/blog', icon: FileEdit },
    { label: 'Comments Moderation', href: '/admin/comments', icon: MessageSquare },
    { label: 'Media Library & Uploads', href: '/admin/media', icon: Image },
    { label: 'Contact Inquiries', href: '/admin/inquiries', icon: Inbox },
    { label: 'Site Settings & SEO', href: '/admin/settings', icon: Settings },
  ];

  return (
    <aside className="w-64 bg-[#0B132B] border-r border-[#1C2541] flex flex-col shrink-0 min-h-screen">
      {/* Branding */}
      <div className="p-6 border-b border-[#1C2541]">
        <Link href="/admin" className="block">
          <span className="font-serif text-lg font-bold text-slate-100 block">
            ZOHREH AMIRI SARDARI
          </span>
          <span className="text-[10px] uppercase font-mono tracking-widest text-cyan-400">
            Integrated Payload CMS
          </span>
        </Link>
        {user && (
          <div className="mt-4 p-2.5 rounded bg-[#15203D] border border-slate-700/60 text-xs">
            <p className="font-semibold text-slate-200">{user.name}</p>
            <p className="text-[11px] text-cyan-300 font-mono capitalize">{user.role}</p>
          </div>
        )}
      </div>

      {/* Nav List */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center space-x-3 px-3 py-2 text-xs font-medium rounded-lg transition-colors ${
                isActive
                  ? 'bg-cyan-950 text-cyan-300 border border-cyan-800/80 font-semibold'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-[#15203D]'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0 text-cyan-400" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Footer controls */}
      <div className="p-4 border-t border-[#1C2541] space-y-2">
        <Link
          href="/"
          target="_blank"
          className="flex items-center justify-between px-3 py-2 text-xs text-slate-300 hover:text-white hover:bg-[#15203D] rounded-lg transition-colors"
        >
          <span>View Live Website</span>
          <ExternalLink className="w-3.5 h-3.5 text-cyan-400" />
        </Link>
        <button
          onClick={handleLogout}
          className="w-full flex items-center space-x-2 px-3 py-2 text-xs text-rose-400 hover:bg-rose-950/40 rounded-lg transition-colors text-left"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign Out Admin</span>
        </button>
      </div>
    </aside>
  );
}
