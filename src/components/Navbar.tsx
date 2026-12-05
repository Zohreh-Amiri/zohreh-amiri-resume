'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Menu,
  X,
  FileText,
  Lock,
  Search,
  GraduationCap,
  BarChart3,
  Download,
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

  const isAnalyticsTrack = pathname?.startsWith('/analytics') ?? false;
  const t = i18nContent[currentLocale];

  const isCurrent = (path: string) => {
    if (path === '/' && pathname === '/') return true;
    if (path !== '/' && pathname?.startsWith(path)) return true;
    return false;
  };

  const academicNavLinks = [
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

  const analyticsNavLinks = [
    { name: 'Overview', href: '/analytics#overview' },
    { name: 'Core Skills', href: '/analytics#skills' },
    { name: 'Experience', href: '/analytics#experience' },
    { name: 'Projects', href: '/analytics#projects' },
    { name: 'Certifications & Languages', href: '/analytics#certifications' },
  ];

  const activeLinks = isAnalyticsTrack ? analyticsNavLinks : academicNavLinks;
  const activePdfUrl = isAnalyticsTrack
    ? '/Zohreh_Amiri_Sardari_Industry_Resume.pdf'
    : '/Zohreh_Amiri_Sardari_Academic_CV.pdf';

  return (
    <header
      dir={t.dir}
      className="sticky top-0 z-50 bg-[#0B132B]/95 backdrop-blur-md border-b border-[#1C2541] transition-all"
    >
      {/* Prominent Portfolio Track Switcher Strip */}
      <div className="bg-[#070C18]/95 border-b border-[#1C2541]/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center space-x-2">
            <span className="hidden sm:inline text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Portfolio Track:
            </span>
            <nav
              aria-label="Portfolio track switcher"
              className="inline-flex items-center p-0.5 rounded-lg bg-[#0F172A] border border-slate-700/80 shadow-inner"
            >
              <Link
                href="/"
                className={`inline-flex items-center space-x-1.5 px-3 py-1 rounded-md text-xs font-semibold transition-all ${
                  !isAnalyticsTrack
                    ? 'bg-cyan-700 text-white shadow-sm'
                    : 'text-slate-300 hover:text-white hover:bg-[#1C2541]/70'
                }`}
              >
                <GraduationCap className="w-3.5 h-3.5 shrink-0" />
                <span>{t.tracks.academic}</span>
              </Link>
              <Link
                href="/analytics"
                className={`inline-flex items-center space-x-1.5 px-3 py-1 rounded-md text-xs font-semibold transition-all ${
                  isAnalyticsTrack
                    ? 'bg-cyan-700 text-white shadow-sm'
                    : 'text-slate-300 hover:text-white hover:bg-[#1C2541]/70'
                }`}
              >
                <BarChart3 className="w-3.5 h-3.5 shrink-0" />
                <span>{t.tracks.industry}</span>
              </Link>
            </nav>
          </div>

          <div className="hidden md:flex items-center space-x-3 text-[11px] text-slate-400">
            {isAnalyticsTrack ? (
              <>
                <span className="inline-flex items-center space-x-1.5 text-emerald-400 font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Available for Remote &amp; EU Contract Roles</span>
                </span>
                <span className="text-slate-600">&bull;</span>
                <span className="font-mono text-slate-300">Antalya, Türkiye (GMT+3)</span>
              </>
            ) : (
              <span>Academic Research, Quantitative Methodology &amp; Teaching Portfolio</span>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-3.5 sm:pt-5 sm:pb-4">
        <div className="flex items-center justify-between gap-2 sm:gap-4 min-h-[3.25rem]">
          {/* Logo & Track Title */}
          <Link
            href={isAnalyticsTrack ? '/analytics' : '/'}
            className="flex flex-col gap-0.5 min-w-0 xl:shrink-0 group"
          >
            <span className="font-serif text-[15px] sm:text-xl 2xl:text-2xl font-bold tracking-wide leading-tight text-slate-100 group-hover:text-cyan-400 transition-colors truncate sm:overflow-visible">
              {t.name}
            </span>
            <span className="text-[9px] sm:text-[11px] 2xl:text-xs font-sans uppercase tracking-wider sm:tracking-widest leading-tight text-cyan-400/90 font-medium truncate sm:overflow-visible">
              {isAnalyticsTrack ? 'Data Analyst & Business Analytics Consultant' : t.tagline}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center space-x-0.5 2xl:space-x-1">
            {activeLinks
              .filter((link) => isAnalyticsTrack || link.href !== '/cv')
              .map((link) => {
                const active = !isAnalyticsTrack && isCurrent(link.href);
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`px-1.5 2xl:px-2.5 py-1.5 text-[11px] 2xl:text-xs font-medium whitespace-nowrap rounded transition-colors ${
                      active
                        ? 'text-cyan-300 bg-[#1C2541] font-semibold'
                        : 'text-slate-300 hover:text-white hover:bg-[#1C2541]/50'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}

            {/* Language Switcher (shown cleanly on Academic track) */}
            {!isAnalyticsTrack && (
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
            )}

            {/* Quick Actions */}
            <div className="pl-2 flex items-center space-x-2">
              {!isAnalyticsTrack && (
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
              )}

              {isAnalyticsTrack ? (
                <a
                  href="/Zohreh_Amiri_Sardari_Industry_Resume.pdf"
                  download
                  className="inline-flex items-center space-x-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-cyan-700 hover:bg-cyan-600 rounded shadow-sm transition-all"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Resume PDF</span>
                </a>
              ) : (
                <Link
                  href="/cv"
                  className="inline-flex items-center space-x-1 px-2.5 py-1.5 text-xs font-medium text-white bg-cyan-700 hover:bg-cyan-600 rounded shadow-sm transition-all"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>CV</span>
                </Link>
              )}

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
          <div className="flex xl:hidden items-center space-x-1 sm:space-x-2 shrink-0">
            {!isAnalyticsTrack && (
              <>
                <button
                  onClick={() => setSearchOpen(true)}
                  className="p-2 text-slate-400 hover:text-cyan-300 hover:bg-[#1C2541] rounded"
                  title="Search"
                >
                  <Search className="w-4 h-4 text-cyan-400" />
                </button>
                <div className="hidden sm:flex items-center space-x-1 mr-1">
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
              </>
            )}

            <Link
              href="/admin"
              className="hidden sm:inline-flex p-2 text-slate-400 hover:text-white"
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
          {activeLinks.map((link) => {
            const active = !isAnalyticsTrack && isCurrent(link.href);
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
          <div className="pt-4 border-t border-slate-800 space-y-3">
            {!isAnalyticsTrack && (
              <div className="flex items-center justify-between px-1 sm:hidden">
                <span className="text-xs text-slate-400">Language:</span>
                <div className="flex items-center space-x-1">
                  {(['en', 'fa', 'tr'] as Locale[]).map((loc) => (
                    <button
                      key={loc}
                      onClick={() => setCurrentLocale(loc)}
                      className={`px-2 py-1 text-[11px] font-mono uppercase rounded ${
                        currentLocale === loc ? 'bg-cyan-700 text-white' : 'text-slate-400 bg-[#15203D]'
                      }`}
                    >
                      {loc}
                    </button>
                  ))}
                </div>
              </div>
            )}
            <a
              href={activePdfUrl}
              download
              className="block w-full text-center py-2.5 text-xs font-semibold text-white bg-cyan-700 hover:bg-cyan-600 rounded"
            >
              {isAnalyticsTrack ? 'Download Industry Resume (PDF)' : t.downloadCv}
            </a>
            <Link
              href="/admin"
              onClick={() => setIsOpen(false)}
              className="sm:hidden flex items-center justify-center space-x-2 w-full py-2 text-xs text-slate-300 bg-[#15203D] rounded border border-slate-700"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>CMS Admin Portal</span>
            </Link>
          </div>
        </div>
      )}

      {/* Global Interactive Search Modal */}
      <SearchPalette isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </header>
  );
}
