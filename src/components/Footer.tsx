'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MapPin, ArrowUpRight } from 'lucide-react';

export default function Footer() {
  const currentYear = 2026;
  const pathname = usePathname();
  const isAnalyticsTrack = pathname?.startsWith('/analytics') ?? false;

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
              {isAnalyticsTrack
                ? 'Data Analyst & Business Analytics Consultant'
                : 'Ph.D. Researcher | Akdeniz University'}
            </p>
            <p className="text-xs leading-relaxed text-slate-400">
              {isAnalyticsTrack
                ? 'Transforming complex datasets into actionable business intelligence, interactive dashboards, and predictive models for remote and European contract teams.'
                : 'Interdisciplinary business administration researcher and analytics professional bridging management science, quantitative research, data analytics, and emerging artificial intelligence technologies.'}
            </p>
            <div className="flex items-center space-x-2 text-xs text-slate-400 pt-1">
              <MapPin className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
              <span>{isAnalyticsTrack ? 'Antalya, Türkiye (GMT+3)' : 'Antalya, Türkiye'}</span>
            </div>
          </div>

          {/* Track Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-200">
              {isAnalyticsTrack ? 'Analytics Sections' : 'Academic & Research'}
            </h4>
            {isAnalyticsTrack ? (
              <ul className="space-y-2 text-xs">
                <li>
                  <Link href="/analytics#skills" className="hover:text-cyan-300 transition-colors">
                    Core Technical Skills
                  </Link>
                </li>
                <li>
                  <Link href="/analytics#experience" className="hover:text-cyan-300 transition-colors">
                    Consulting &amp; Data Experience
                  </Link>
                </li>
                <li>
                  <Link href="/analytics#projects" className="hover:text-cyan-300 transition-colors">
                    Selected Analytics Projects
                  </Link>
                </li>
                <li>
                  <Link href="/analytics#certifications" className="hover:text-cyan-300 transition-colors">
                    Certifications &amp; Languages
                  </Link>
                </li>
                <li>
                  <a
                    href="/Zohreh_Amiri_Sardari_Industry_Resume.pdf"
                    download
                    className="hover:text-cyan-300 transition-colors"
                  >
                    Download Industry Resume (PDF)
                  </a>
                </li>
              </ul>
            ) : (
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
            )}
          </div>

          {/* Professional Portfolio Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-200">
              Portfolio Tracks &amp; Pages
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/" className="hover:text-cyan-300 transition-colors">
                  Academic Portfolio Track
                </Link>
              </li>
              <li>
                <Link href="/analytics" className="hover:text-cyan-300 transition-colors">
                  Industry &amp; Analytics Track
                </Link>
              </li>
              {!isAnalyticsTrack && (
                <>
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
                    <Link href="/cv" className="hover:text-cyan-300 transition-colors">
                      Full Curriculum Vitae
                    </Link>
                  </li>
                </>
              )}
              <li>
                <Link href="/contact" className="hover:text-cyan-300 transition-colors">
                  Collaboration &amp; Inquiries
                </Link>
              </li>
            </ul>
          </div>

          {/* Profiles & Direct Contact */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-200">
              {isAnalyticsTrack ? 'Direct Channels' : 'Verified Profiles & Ethics'}
            </h4>
            <div className="space-y-2 text-xs">
              <a
                href="https://github.com/Zohreh-Amiri"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-2 rounded bg-[#0B132B] border border-[#1C2541] hover:border-cyan-500/50 transition-colors text-slate-300"
              >
                <span>GitHub (Zohreh-Amiri)</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-cyan-400" />
              </a>
              {isAnalyticsTrack ? (
                <a
                  href="mailto:Amiri_zohreh@hotmail.com"
                  className="flex items-center justify-between p-2 rounded bg-[#0B132B] border border-[#1C2541] hover:border-cyan-500/50 transition-colors text-slate-300"
                >
                  <span>Amiri_zohreh@hotmail.com</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-cyan-400" />
                </a>
              ) : (
                <>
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
                </>
              )}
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
            &copy; {currentYear} Zohreh Amiri Sardari. All rights reserved. Built with Next.js &amp; Integrated CMS.
          </p>
          <div className="flex items-center space-x-6 mt-4 sm:mt-0">
            <Link href="/contact" className="hover:text-slate-300">
              {isAnalyticsTrack ? 'Contract Inquiries' : 'Academic Collaboration'}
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
