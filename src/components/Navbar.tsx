'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Menu,
  X,
  FileText,
  Lock,
  Globe2,
  Search,
} from 'lucide-react';
import { i18nContent, Locale } from '@/lib/i18n';
import SearchPalette from '@/components/SearchPalette';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [currentLocale, setCurrentLocale] = useState<Locale>('en');
  const pathname = usePathname();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const t = i18nContent[currentLocale];

  const isCurrent = (path: string) => {
    if (path === '/' && pathname === '/') return true;
    if (path !== '/' && pathname?.startsWith(path)) return true;
    return false;
  };

  const navLinks = [
    { name: t.nav.home, href: '/' },
    { name: t.nav.about, href: '/about' },
    { name: t.nav.academic, href: '/academic' },
    { name: t.nav.research, href: '/research' },
    { name: t.nav.publications, href: '/publications' },
    { name: t.nav.projects, href: '/projects' },
    { name: t.nav.experience, href: '/experience' },
    { name: t.nav.skills, href: '/skills' },
    { name: t.nav.blog, href: '/blog' },
    { name: t.nav.gallery, href: '/gallery' },
    { name: t.nav.cv, href: '/cv' },
    { name: t.nav.contact, href: '/contact' },
  ];

  return (
    <header
      dir={t.dir}
      className="sticky top-0 z-50 bg-[#0B132B]/95 backdrop-blur-md border-b border-[#1C2541] transition-all"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Academic Title */}
          <Link href="/" className="flex flex-col group">
            <span className="font-serif text-xl sm:text-2xl font-bold tracking-wide text-slate-100 group-hover:text-cyan-400 transition-colors">
              {t.name}
            </span>
            <span className="text-xs font-sans uppercase tracking-widest text-cyan-400/90 font-medium">
              {t.tagline}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center space-x-1">
            {navLinks.map((link) => {
              const active = isCurrent(link.href);
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`px-2.5 py-1.5 text-xs font-medium rounded transition-colors ${
                    active
                      ? 'text-cyan-300 bg-[#1C2541] font-semibold'
                      : 'text-slate-300 hover:text-white hover:bg-[#1C2541]/50'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}

            {/* Language Switcher */}
            <div className="pl-3 flex items-center space-x-1 border-l border-slate-700 ml-2">
              <button
                onClick={() => setCurrentLocale('en')}
                className={`px-1.5 py-0.5 text-[10px] font-mono rounded ${
                  currentLocale === 'en'
                    ? 'bg-cyan-700 text-white font-bold'
                    : 'text-slate-400 hover:text-white'
                }`}
                title="English"
              >
                EN
              </button>
              <button
                onClick={() => setCurrentLocale('fa')}
                className={`px-1.5 py-0.5 text-[10px] font-mono rounded ${
                  currentLocale === 'fa'
                    ? 'bg-cyan-700 text-white font-bold'
                    : 'text-slate-400 hover:text-white'
                }`}
                title="Persian (فارسی)"
              >
                FA
              </button>
              <button
                onClick={() => setCurrentLocale('tr')}
                className={`px-1.5 py-0.5 text-[10px] font-mono rounded ${
                  currentLocale === 'tr'
                    ? 'bg-cyan-700 text-white font-bold'
                    : 'text-slate-400 hover:text-white'
                }`}
                title="Turkish (Türkçe)"
              >
                TR
              </button>
            </div>

            {/* Quick Actions */}
            <div className="pl-2 flex items-center space-x-2">
              <button
                onClick={() => setSearchOpen(true)}
                className="inline-flex items-center space-x-1.5 px-2.5 py-1.5 text-xs text-slate-300 hover:text-white bg-[#15203D] hover:bg-[#1C2541] border border-slate-700/60 rounded transition-all"
                title="Search (Ctrl+K / ⌘K)"
              >
                <Search className="w-3.5 h-3.5 text-cyan-400" />
                <span className="hidden 2xl:inline">Search</span>
                <kbd className="hidden sm:inline-block px-1 text-[9px] font-mono text-slate-400 bg-slate-800 rounded">
                  ⌘K
                </kbd>
              </button>

              <Link
                href="/cv"
                className="inline-flex items-center space-x-1 px-2.5 py-1.5 text-xs font-medium text-white bg-cyan-700 hover:bg-cyan-600 rounded shadow-sm transition-all"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>CV</span>
              </Link>
              <Link
                href="/admin"
                title="CMS Admin Panel"
                className="p-1.5 text-slate-400 hover:text-cyan-300 hover:bg-[#1C2541] rounded transition-colors"
              >
                <Lock className="w-4 h-4" />
              </Link>
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <div className="flex xl:hidden items-center space-x-2">
            <button
              onClick={() => setSearchOpen(true)}
              className="p-2 text-slate-400 hover:text-cyan-300 hover:bg-[#1C2541] rounded"
              title="Search"
            >
              <Search className="w-4 h-4 text-cyan-400" />
            </button>
            {/* Language Switcher Mobile */}
            <div className="flex items-center space-x-1 mr-1">
              <button
                onClick={() => setCurrentLocale('en')}
                className={`px-1.5 py-0.5 text-[10px] font-mono rounded ${
                  currentLocale === 'en' ? 'bg-cyan-700 text-white' : 'text-slate-400'
                }`}
              >
                EN
              </button>
              <button
                onClick={() => setCurrentLocale('fa')}
                className={`px-1.5 py-0.5 text-[10px] font-mono rounded ${
                  currentLocale === 'fa' ? 'bg-cyan-700 text-white' : 'text-slate-400'
                }`}
              >
                FA
              </button>
              <button
                onClick={() => setCurrentLocale('tr')}
                className={`px-1.5 py-0.5 text-[10px] font-mono rounded ${
                  currentLocale === 'tr' ? 'bg-cyan-700 text-white' : 'text-slate-400'
                }`}
              >
                TR
              </button>
            </div>

            <Link
              href="/admin"
              className="p-2 text-slate-400 hover:text-white"
              title="CMS Login"
            >
              <Lock className="w-5 h-5" />
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md text-slate-400 hover:text-white hover:bg-[#1C2541] focus:outline-none"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Dropdown */}
      {isOpen && (
        <div className="xl:hidden bg-[#0B132B] border-b border-[#1C2541] px-4 pt-2 pb-6 space-y-1">
          {navLinks.map((link) => {
            const active = isCurrent(link.href);
            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                  active
                    ? 'text-cyan-300 bg-[#1C2541]'
                    : 'text-slate-300 hover:text-white hover:bg-[#1C2541]/60'
                }`}
              >
                {link.name}
              </Link>
            );
          })}
          <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
            <Link
              href="/downloads/Zohreh_Amiri_Sardari_CV.pdf"
              download
              className="w-full text-center py-2 text-xs font-semibold text-white bg-cyan-700 hover:bg-cyan-600 rounded"
            >
              {t.downloadCv}
            </Link>
          </div>
        </div>
      )}

      {/* Global Interactive Search Modal */}
      <SearchPalette isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </header>
  );
}
