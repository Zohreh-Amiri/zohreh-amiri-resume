import React from 'react';
import Link from 'next/link';
import { Mail, MapPin, GraduationCap, ArrowUpRight, BookOpen } from 'lucide-react';

export default function Footer() {
  const currentYear = 2026;

  return (
    <footer className="bg-[#070C18] border-t border-[#1C2541] text-slate-400 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Identity & Bio */}
          <div className="space-y-4">
            <h3 className="font-serif text-lg font-bold text-slate-100 tracking-wide">
              ZOHREH AMIRI SARDARI
            </h3>
            <p className="text-xs text-cyan-400 font-medium uppercase tracking-wider">
              Ph.D. Researcher | Akdeniz University
            </p>
            <p className="text-xs leading-relaxed text-slate-400">
              Interdisciplinary business administration researcher and analytics professional bridging management science, quantitative research, data analytics, and emerging artificial intelligence technologies.
            </p>
            <div className="flex items-center space-x-2 text-xs text-slate-400 pt-1">
              <MapPin className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
              <span>Antalya, Türkiye</span>
            </div>
          </div>

          {/* Quick Academic Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-200">
              Academic &amp; Research
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/academic" className="hover:text-cyan-300 transition-colors">
                  Doctoral Program &amp; Examination
                </Link>
              </li>
              <li>
                <Link href="/publications" className="hover:text-cyan-300 transition-colors">
                  Publications &amp; Citations
                </Link>
              </li>
              <li>
                <Link href="/research" className="hover:text-cyan-300 transition-colors">
                  Working Papers &amp; Methodologies
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-cyan-300 transition-colors">
                  Funded Industry &amp; Analytical Projects
                </Link>
              </li>
              <li>
                <Link href="/skills" className="hover:text-cyan-300 transition-colors">
                  Technical &amp; Software Competencies
                </Link>
              </li>
            </ul>
          </div>

          {/* Professional Portfolio Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-200">
              Professional Portfolio
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/experience" className="hover:text-cyan-300 transition-colors">
                  University Teaching &amp; Consulting
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-cyan-300 transition-colors">
                  Research Perspectives &amp; Blog
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-cyan-300 transition-colors">
                  Diagrams &amp; Media Gallery
                </Link>
              </li>
              <li>
                <Link href="/cv" className="hover:text-cyan-300 transition-colors">
                  Full Curriculum Vitae
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-cyan-300 transition-colors">
                  Collaboration Inquiries
                </Link>
              </li>
            </ul>
          </div>

          {/* Profiles & Verification */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-200">
              Verified Profiles &amp; Ethics
            </h4>
            <div className="space-y-2 text-xs">
              <a
                href="https://scholar.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-2 rounded bg-[#0B132B] border border-[#1C2541] hover:border-cyan-500/50 transition-colors text-slate-300"
              >
                <span>Google Scholar (100+ Citations)</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-cyan-400" />
              </a>
              <a
                href="https://orcid.org"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-2 rounded bg-[#0B132B] border border-[#1C2541] hover:border-cyan-500/50 transition-colors text-slate-300"
              >
                <span>ORCID Profile</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-cyan-400" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-2 rounded bg-[#0B132B] border border-[#1C2541] hover:border-cyan-500/50 transition-colors text-slate-300"
              >
                <span>LinkedIn Professional</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-cyan-400" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-[#1C2541] flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400">
          <p>
            &copy; {currentYear} Zohreh Amiri Sardari. All rights reserved. Built with Next.js &amp; Integrated Academic CMS.
          </p>
          <div className="flex items-center space-x-6 mt-4 sm:mt-0">
            <Link href="/contact" className="hover:text-slate-300">
              Academic Collaboration
            </Link>
            <Link href="/admin" className="hover:text-slate-300">
              CMS Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
