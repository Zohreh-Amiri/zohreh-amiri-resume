import React from 'react';
import PublicLayout from '@/components/PublicLayout';
import SectionHeader from '@/components/SectionHeader';
import Badge from '@/components/Badge';
import BibtexButton from '@/components/BibtexButton';
import { getDatabase } from '@/lib/db';
import { BookOpen, ExternalLink } from 'lucide-react';

export const metadata = {
  title: 'Publications & Citation Record | Zohreh Amiri Sardari',
  description: 'Independently verifiable peer-reviewed articles indexed in JCR and Scopus databases with over 100 Google Scholar citations.',
};

export default function PublicationsPage() {
  const db = getDatabase();
  const { publications } = db;
  const publishedPubs = publications.filter((p) => p.isPublished);

  const bibtexSample = `@article{sardari2024smart,
  title={Smart Experience and Green Health Tourism...},
  author={Amiri Sardari, Zohreh and others},
  journal={Sustainability},
  volume={16},
  number={11},
  pages={4546},
  year={2024},
  publisher={MDPI}
}`;

  return (
    <PublicLayout>
      <div className="py-16 sm:py-20 bg-[#070C18]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Scholarly Output"
            title="Publications &amp; Citation Record"
            subtitle="Independently verifiable peer-reviewed articles indexed in JCR and Scopus databases"
          />

          {/* Citation Analytics Card */}
          <div className="mb-12 p-8 rounded-2xl bg-[#0F172A] border border-[#1E293B] shadow-xl">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
              <div>
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">
                  Google Scholar Impact
                </span>
                <span className="text-4xl font-serif font-bold text-cyan-400 mt-1 block">
                  100+ Citations
                </span>
                <p className="text-xs text-slate-400 mt-1">
                  Reported verification milestone: August 18, 2026
                </p>
              </div>

              <div>
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">
                  Journal Indexing Classification
                </span>
                <div className="flex items-center space-x-2 mt-2">
                  <Badge variant="cyan" size="md">JCR Q2 (Clarivate)</Badge>
                  <Badge variant="blue" size="md">Scopus Indexed</Badge>
                </div>
                <p className="text-xs text-slate-400 mt-2">
                  Independently verifiable journal impact factor
                </p>
              </div>

              <div className="text-left md:text-right">
                <a
                  href="https://scholar.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-lg bg-cyan-700 hover:bg-cyan-600 text-white text-xs font-semibold uppercase tracking-wider transition-all"
                >
                  <span>Google Scholar Profile</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Publications List */}
          <div className="space-y-8">
            <h3 className="font-serif text-2xl font-bold text-slate-100 flex items-center space-x-2">
              <BookOpen className="w-6 h-6 text-cyan-400" />
              <span>Peer-Reviewed Journal Articles</span>
            </h3>

            {publishedPubs.map((pub) => (
              <div
                key={pub.id}
                className="p-8 sm:p-10 rounded-2xl bg-[#0F172A] border border-[#1E293B] shadow-lg space-y-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="cyan">{pub.journal} ({pub.year})</Badge>
                    {pub.indexing.map((idx, i) => (
                      <Badge key={i} variant="blue">{idx}</Badge>
                    ))}
                    <Badge variant="emerald">{pub.citationsCount}+ Citations</Badge>
                  </div>
                  <span className="text-xs font-mono text-slate-400">
                    Vol. {pub.volume}, Issue {pub.issue}, Article No. {pub.articleNumber}
                  </span>
                </div>

                <div>
                  <h4 className="font-serif text-2xl font-bold text-slate-100 leading-snug">
                    {pub.title}
                  </h4>
                  <p className="mt-2 text-xs text-cyan-400 font-medium">
                    Authors: {pub.authors.join('; ')}
                  </p>
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">
                    Article Abstract
                  </span>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {pub.abstract}
                  </p>
                </div>

                {/* BibTeX and Metadata Controls */}
                <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">
                  <BibtexButton id={pub.id} bibtex={bibtexSample} />

                  <div className="text-xs text-slate-400 italic">
                    Note: Full author list and official DOI are editable in the CMS upon final journal metadata indexing.
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PublicLayout>
  );
}
