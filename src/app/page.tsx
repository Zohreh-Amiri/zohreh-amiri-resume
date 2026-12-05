import React from 'react';
import Link from 'next/link';
import PublicLayout from '@/components/PublicLayout';
import SectionHeader from '@/components/SectionHeader';
import Badge from '@/components/Badge';
import { getDatabase } from '@/lib/db';
import {
  ArrowRight,
  Download,
  BookOpen,
  GraduationCap,
  Briefcase,
  Layers,
  Sparkles,
  ExternalLink,
  CheckCircle2,
  FileText,
  Mail,
  ChevronRight,
  TrendingUp,
  Cpu,
  Share2,
} from 'lucide-react';

export default function HomePage() {
  const db = getDatabase();
  const { biography, education, experience, publications, researchProjects, skills, blogPosts, media, siteSettings } = db;

  const publishedPosts = blogPosts.filter((p) => p.status === 'published').slice(0, 3);
  const publishedProjects = db.projects.filter((p) => p.status === 'published').slice(0, 3);

  const researchInterests = [
    { title: 'Business Analytics & Decision Science', desc: 'Quantitative modeling, predictive analytics, and data-driven executive decision-making.' },
    { title: 'Artificial Intelligence in Business', desc: 'AI-enabled organizational transformation, cognitive augmentation, and algorithmic governance.' },
    { title: 'Digital Transformation & Smart Systems', desc: 'Enterprise digital twins, business process simulation, and intelligent operations.' },
    { title: 'Strategic Marketing & Consumer Intelligence', desc: 'Consumer behavior, green health tourism dynamics, and multi-criteria strategy prioritization.' },
    { title: 'Entrepreneurship & Innovation', desc: 'SME commercialization, artisanal cluster modernization, and agile product development.' },
    { title: 'Quantitative Research Methodology', desc: 'PLS-SEM, CB-SEM, PRISMA systematic literature reviews, and Fuzzy FUCOM decision modeling.' },
  ];

  return (
    <PublicLayout>
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#0B132B] via-[#0B132B] to-[#070C18] border-b border-[#1C2541] py-20 lg:py-28">
        <div className="absolute inset-0 opacity-5 pointer-events-none bg-[radial-gradient(#38BDF8_1px,transparent_1px)] [background-size:24px_24px]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-cyan-950/80 border border-cyan-800/60 text-cyan-300 text-xs font-semibold uppercase tracking-wider">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                <span>Akdeniz University &bull; Ph.D. Researcher</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-slate-100 tracking-tight leading-[1.15]">
                {biography.fullName}
              </h1>

              <p className="text-lg sm:text-xl font-serif text-cyan-300 font-medium leading-relaxed">
                {siteSettings.professionalHeadline}
              </p>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                {siteSettings.heroStatement}
              </p>

              {/* Action Buttons */}
              <div className="pt-4 flex flex-wrap items-center gap-4">
                <a
                  href="/Zohreh_Amiri_Sardari_Academic_CV.pdf"
                  download
                  className="inline-flex items-center space-x-2 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white bg-cyan-700 hover:bg-cyan-600 rounded-lg shadow-lg hover:shadow-cyan-900/40 transition-all"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Academic CV (PDF)</span>
                </a>
                <Link
                  href="/research"
                  className="inline-flex items-center space-x-2 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-slate-200 bg-[#15203D] hover:bg-[#1C2541] border border-slate-700 rounded-lg transition-all"
                >
                  <BookOpen className="w-4 h-4 text-cyan-400" />
                  <span>Explore Research</span>
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center space-x-2 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-slate-300 hover:text-white border border-transparent hover:border-slate-700 rounded-lg transition-all"
                >
                  <Mail className="w-4 h-4 text-slate-400" />
                  <span>Contact</span>
                </Link>
              </div>

              {/* Verified Profiles Banner */}
              <div className="pt-6 border-t border-[#1C2541] flex flex-wrap items-center gap-4 text-xs text-slate-400">
                <span className="font-semibold text-slate-300 uppercase tracking-wider text-[11px]">
                  Verified Scholarly Profiles:
                </span>
                <a
                  href={siteSettings.scholarUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-cyan-400 transition-colors flex items-center space-x-1"
                >
                  <span>Google Scholar (100+ Citations)</span>
                  <ExternalLink className="w-3 h-3 text-cyan-400" />
                </a>
                <span>&bull;</span>
                <a
                  href={siteSettings.orcidUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-cyan-400 transition-colors flex items-center space-x-1"
                >
                  <span>ORCID</span>
                  <ExternalLink className="w-3 h-3 text-cyan-400" />
                </a>
                <span>&bull;</span>
                <a
                  href={siteSettings.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-cyan-400 transition-colors flex items-center space-x-1"
                >
                  <span>LinkedIn</span>
                  <ExternalLink className="w-3 h-3 text-cyan-400" />
                </a>
              </div>
            </div>

            {/* Right Portrait & Academic Highlight Card */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md bg-gradient-to-b from-[#15203D] to-[#0F172A] p-2 rounded-2xl border border-slate-700 shadow-2xl">
                <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-[#070C18]">
                  <img
                    src={biography.portraitUrl}
                    alt={biography.fullName}
                    className="w-full h-full object-cover"
                  />
                  {/* Overlay Credential Badge */}
                  <div className="absolute bottom-4 left-4 right-4 p-4 rounded-lg bg-[#0B132B]/95 backdrop-blur-md border border-cyan-500/30 text-xs">
                    <p className="font-serif font-bold text-slate-100 text-sm">
                      Ph.D. Comprehensive Exam Passed
                    </p>
                    <p className="text-[11px] text-cyan-400 font-mono mt-0.5">
                      Oct 5, 2026 &bull; AI, Big Data &amp; Management Science
                    </p>
                    <p className="text-slate-300 text-[11px] mt-1">
                      Türkiye Scholarships (YTB) Full Ph.D. Scholarship
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PROFESSIONAL BIOGRAPHY SUMMARY */}
      <section className="py-20 bg-[#070C18] border-b border-[#1C2541]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Professional Identity"
            title="Evidence-Based Research & Analytics"
            subtitle="Bridging empirical quantitative rigor with emergent technological systems"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-8 space-y-5 text-slate-300 text-base leading-relaxed">
              {biography.fullBio.map((paragraph, index) => (
                <p key={index} className="text-justify sm:text-left">
                  {paragraph}
                </p>
              ))}

              <div className="pt-4 flex items-center space-x-6 text-sm">
                <Link
                  href="/about"
                  className="inline-flex items-center space-x-1.5 text-cyan-400 hover:text-cyan-300 font-semibold"
                >
                  <span>Read Full Academic Biography</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/academic"
                  className="inline-flex items-center space-x-1.5 text-slate-400 hover:text-slate-200"
                >
                  <span>Academic Trajectory &amp; Degrees</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Quick Metrics Column */}
            <div className="lg:col-span-4 bg-[#0B132B] p-6 rounded-xl border border-[#1C2541] space-y-6">
              <h3 className="font-serif text-lg font-bold text-slate-100 border-b border-slate-800 pb-3">
                Key Academic Benchmarks
              </h3>

              <div className="space-y-4">
                <div>
                  <span className="text-xs text-slate-400 uppercase tracking-wider block">Doctoral GPA</span>
                  <span className="text-2xl font-serif font-bold text-cyan-400">3.95 / 4.00</span>
                  <span className="text-xs text-slate-400 block">Akdeniz University, Türkiye</span>
                </div>

                <div>
                  <span className="text-xs text-slate-400 uppercase tracking-wider block">Master's GPA</span>
                  <span className="text-2xl font-serif font-bold text-cyan-400">3.77 / 4.00</span>
                  <span className="text-xs text-slate-400 block">Funded Industry Research Grant Recipient</span>
                </div>

                <div>
                  <span className="text-xs text-slate-400 uppercase tracking-wider block">Scholarly Citations</span>
                  <span className="text-2xl font-serif font-bold text-cyan-400">100+</span>
                  <span className="text-xs text-slate-400 block">Google Scholar (Reported Aug 2026)</span>
                </div>

                <div>
                  <span className="text-xs text-slate-400 uppercase tracking-wider block">National Ph.D. Exam</span>
                  <span className="text-2xl font-serif font-bold text-cyan-400">Rank 123</span>
                  <span className="text-xs text-slate-400 block">Competitive Nationwide Ranking</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. RESEARCH INTERESTS INTERACTIVE CARDS */}
      <section className="py-20 bg-[#0B132B]/60 border-b border-[#1C2541]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Core Agenda"
            title="Research Interests &amp; Disciplines"
            subtitle="Interdisciplinary inquiries combining management science, behavioral modeling, and intelligent computing"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {researchInterests.map((interest, idx) => (
              <div
                key={idx}
                className="p-6 rounded-xl bg-[#0B132B] border border-[#1C2541] hover:border-cyan-500/50 hover:bg-[#15203D] transition-all duration-300 group shadow-sm"
              >
                <div className="w-10 h-10 rounded-lg bg-cyan-950/80 border border-cyan-800/50 flex items-center justify-center text-cyan-400 mb-4 group-hover:scale-110 transition-transform">
                  <Sparkles className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-lg font-bold text-slate-100 group-hover:text-cyan-300 transition-colors">
                  {interest.title}
                </h3>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                  {interest.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/research"
              className="inline-flex items-center space-x-2 text-sm font-semibold text-cyan-400 hover:text-cyan-300"
            >
              <span>Explore Doctoral Research Agenda &amp; Working Papers</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. FEATURED RESEARCH PUBLICATIONS & WORKING PAPERS */}
      <section className="py-20 bg-[#070C18] border-b border-[#1C2541]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Scholarly Contributions"
            title="Selected Publications &amp; Working Papers"
            subtitle="Empirical articles published in indexed international journals and ongoing research projects"
          />

          <div className="space-y-6">
            {/* Published Article */}
            {publications.map((pub) => (
              <div
                key={pub.id}
                className="p-8 rounded-2xl bg-[#0F172A] border border-[#1E293B] hover:border-cyan-500/40 transition-all shadow-md"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="cyan">{pub.journal} ({pub.year})</Badge>
                    {pub.indexing.map((idx, i) => (
                      <Badge key={i} variant="blue">{idx}</Badge>
                    ))}
                    <Badge variant="emerald">{pub.citationsCount}+ Citations</Badge>
                  </div>
                  <span className="text-xs font-mono text-slate-400">
                    Vol. {pub.volume}, Issue {pub.issue}, Art. {pub.articleNumber}
                  </span>
                </div>

                <h3 className="font-serif text-2xl font-bold text-slate-100 hover:text-cyan-300 transition-colors">
                  {pub.title}
                </h3>

                <p className="mt-1 text-xs text-slate-400 font-medium">
                  {pub.authors.join('; ')} &bull; Subject Area: {pub.subjectArea}
                </p>

                <p className="mt-4 text-sm text-slate-300 leading-relaxed">
                  {pub.abstract}
                </p>

                <div className="mt-6 pt-4 border-t border-[#1C2541] flex flex-wrap items-center justify-between text-xs text-slate-400">
                  <span className="italic">
                    Verified CV record: One Scopus-indexed and JCR Q2 publication with over 100 citations.
                  </span>
                  <Link
                    href="/publications"
                    className="inline-flex items-center space-x-1 text-cyan-400 hover:text-cyan-300 font-semibold"
                  >
                    <span>View Publication System</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}

            {/* Working Papers Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
              {researchProjects.map((rp) => (
                <div
                  key={rp.id}
                  className="p-6 rounded-xl bg-[#0B132B] border border-[#1C2541] hover:border-slate-600 transition-all space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-amber-950/70 text-amber-300 border border-amber-800/60">
                      {rp.statusLabel}
                    </span>
                    <span className="text-xs text-slate-400 font-serif italic">
                      {rp.context}
                    </span>
                  </div>

                  <h4 className="font-serif text-lg font-bold text-slate-100 leading-snug">
                    {rp.title}
                  </h4>

                  <p className="text-xs text-slate-400 leading-relaxed">
                    {rp.abstract}
                  </p>

                  <div className="pt-2 flex flex-wrap gap-1.5">
                    {rp.methodology.map((m, i) => (
                      <span key={i} className="text-[10px] px-2 py-0.5 rounded bg-[#15203D] text-slate-300 border border-slate-700">
                        {m}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. ACADEMIC & TEACHING TRAJECTORY */}
      <section className="py-20 bg-[#0B132B]/40 border-b border-[#1C2541]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Academic Profile"
            title="University Teaching &amp; Education"
            subtitle="Dedication to higher education pedagogy, research advising, and doctoral scholarship"
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Education Highlights */}
            <div className="p-8 rounded-2xl bg-[#0F172A] border border-[#1E293B] space-y-6">
              <div className="flex items-center space-x-3 border-b border-slate-800 pb-4">
                <GraduationCap className="w-6 h-6 text-cyan-400" />
                <h3 className="font-serif text-xl font-bold text-slate-100">
                  Academic Credentials
                </h3>
              </div>

              <div className="space-y-6">
                {education.slice(0, 3).map((edu) => (
                  <div key={edu.id} className="relative pl-6 border-l-2 border-cyan-800/60 space-y-1">
                    <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-cyan-900 border-2 border-cyan-400" />
                    <span className="text-xs font-mono text-cyan-300 font-semibold">{edu.period}</span>
                    <h4 className="font-serif text-base font-bold text-slate-100">{edu.degree}</h4>
                    <p className="text-xs text-slate-400">{edu.institution} &bull; {edu.location}</p>
                    {edu.gpa && (
                      <span className="inline-block mt-1 text-[11px] font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-300">
                        GPA: {edu.gpa}
                      </span>
                    )}
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <Link
                  href="/academic"
                  className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 inline-flex items-center space-x-1"
                >
                  <span>Explore Academic Timeline &amp; Thesis Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Teaching Experience Highlights */}
            <div className="p-8 rounded-2xl bg-[#0F172A] border border-[#1E293B] space-y-6">
              <div className="flex items-center space-x-3 border-b border-slate-800 pb-4">
                <Briefcase className="w-6 h-6 text-cyan-400" />
                <h3 className="font-serif text-xl font-bold text-slate-100">
                  Instruction &amp; Research Advising
                </h3>
              </div>

              <div className="space-y-4">
                <div className="p-4 rounded-lg bg-[#0B132B] border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <h4 className="font-semibold text-slate-100 text-sm">University Lecturer</h4>
                    <span className="text-xs font-mono text-slate-400">2020 – 2023</span>
                  </div>
                  <p className="text-xs text-slate-300">
                    University of Sistan and Baluchestan &bull; Taught Entrepreneurship, Decision-Making, and Research Methods to over 100 evaluated undergraduate students.
                  </p>
                </div>

                <div className="p-4 rounded-lg bg-[#0B132B] border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <h4 className="font-semibold text-slate-100 text-sm">Research Advising</h4>
                    <span className="text-xs font-mono text-slate-400">Academic Sessions</span>
                  </div>
                  <p className="text-xs text-slate-300">
                    Served as an analytical research adviser providing quantitative methodology and statistical assistance to three Master’s thesis candidates.
                  </p>
                </div>

                <div className="p-4 rounded-lg bg-[#0B132B] border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <h4 className="font-semibold text-slate-100 text-sm">Statistical Analysis Trainer</h4>
                    <span className="text-xs font-mono text-slate-400">Razi University</span>
                  </div>
                  <p className="text-xs text-slate-300">
                    Delivered 4-day intensive training in SPSS, SmartPLS, and Structural Equation Modeling concepts.
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  href="/experience"
                  className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 inline-flex items-center space-x-1"
                >
                  <span>View All Professional &amp; Consulting Records</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Academic Service, Delegations & Sustainability Workshops */}
          <div className="mt-8 p-8 rounded-2xl bg-[#0F172A] border border-[#1E293B] space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-4">
              <div className="flex items-center space-x-3">
                <Sparkles className="w-6 h-6 text-cyan-400" />
                <h3 className="font-serif text-xl font-bold text-slate-100">
                  Academic Service, Conferences &amp; Sustainability Workshops
                </h3>
              </div>
              <span className="text-xs font-mono text-cyan-400">Recent Highlights (2026)</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-5 rounded-xl bg-[#0B132B] border border-slate-800 hover:border-cyan-500/40 transition-colors space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant="emerald">International Delegation</Badge>
                  <span className="text-xs font-mono text-cyan-400">Nov 2026</span>
                </div>
                <h4 className="font-serif text-base font-bold text-slate-100">
                  Delegate / Participant &mdash; UN Climate Change Conference (COP31)
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Antalya, Türkiye &bull; Türkiye Scholarships (YTB) delegation.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-[#0B132B] border border-slate-800 hover:border-cyan-500/40 transition-colors space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant="cyan">Sustainability Workshop</Badge>
                  <span className="text-xs font-mono text-cyan-400">Oct 2026</span>
                </div>
                <h4 className="font-serif text-base font-bold text-slate-100">
                  Climate Fresk (İklim Bulmacası) Workshop
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Akdeniz University / ANISF &bull; Collaborative climate science and sustainability engagement.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FEATURED BLOG & THOUGHT LEADERSHIP */}
      <section className="py-20 bg-[#070C18] border-b border-[#1C2541]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Thought Leadership"
            title="Academic Perspectives &amp; Insights"
            subtitle="Reflections on cognitive AI augmentation, methodological rigor in SEM, and digital twin simulation"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {publishedPosts.map((post) => (
              <article
                key={post.id}
                className="flex flex-col justify-between p-6 rounded-2xl bg-[#0F172A] border border-[#1E293B] hover:border-cyan-500/40 transition-all duration-300 group"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-400 mb-3">
                    <span className="font-mono text-[11px] text-cyan-400">
                      {post.readingTimeMinutes} min read
                    </span>
                    <span>
                      {new Date(post.publishedAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </span>
                  </div>

                  <h3 className="font-serif text-xl font-bold text-slate-100 group-hover:text-cyan-300 transition-colors leading-snug">
                    <Link href={`/blog/${post.slug}`}>
                      {post.title}
                    </Link>
                  </h3>

                  <p className="mt-3 text-xs text-slate-400 leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-[#1C2541] flex items-center justify-between">
                  <div className="flex flex-wrap gap-1.5">
                    {post.categories.slice(0, 1).map((cat, i) => (
                      <span key={i} className="text-[10px] px-2 py-0.5 rounded bg-[#1C2541] text-slate-300">
                        {cat}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 inline-flex items-center space-x-1"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/blog"
              className="inline-flex items-center space-x-2 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-slate-200 bg-[#15203D] hover:bg-[#1C2541] border border-slate-700 rounded-lg transition-all"
            >
              <span>Explore All Academic Insights</span>
              <ArrowRight className="w-4 h-4 text-cyan-400" />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. RESEARCH VISUALS & MEDIA PREVIEW */}
      <section className="py-20 bg-[#0B132B]/50 border-b border-[#1C2541]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Visual Assets"
            title="Research Diagrams &amp; Media Gallery"
            subtitle="High-resolution analytical frameworks, structural models, and PRISMA workflow diagrams"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {media.slice(0, 3).map((item) => (
              <div
                key={item.id}
                className="overflow-hidden rounded-xl bg-[#0F172A] border border-[#1E293B] hover:border-cyan-500/50 transition-all group"
              >
                <div className="aspect-[16/10] bg-[#070C18] flex items-center justify-center p-2">
                  <img
                    src={item.url}
                    alt={item.altText}
                    className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4">
                  <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-wider">
                    {item.album}
                  </span>
                  <h4 className="font-serif text-sm font-semibold text-slate-100 mt-1 line-clamp-1">
                    {item.title}
                  </h4>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/gallery"
              className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 inline-flex items-center space-x-1"
            >
              <span>View Dedicated Media &amp; Visuals Gallery</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 8. CALL TO ACTION & COLLABORATION INQUIRIES */}
      <section className="py-20 bg-gradient-to-t from-[#0B132B] to-[#070C18]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <span className="inline-block px-3 py-1 text-xs font-semibold tracking-wider uppercase text-cyan-400 bg-cyan-950/80 border border-cyan-800/60 rounded-full">
            International Academic Networking
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-slate-100">
            Interested in Research Synergy or Consulting?
          </h2>
          <p className="text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            I welcome opportunities for international research collaboration, doctoral symposium contributions, quantitative analytical consulting, and joint academic publications.
          </p>
          <div className="pt-4 flex flex-wrap justify-center items-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center space-x-2 px-8 py-3.5 text-xs font-semibold uppercase tracking-wider text-white bg-cyan-700 hover:bg-cyan-600 rounded-lg shadow-lg hover:shadow-cyan-900/40 transition-all"
            >
              <Mail className="w-4 h-4" />
              <span>Initiate Inquiries</span>
            </Link>
            <a
              href="/Zohreh_Amiri_Sardari_Academic_CV.pdf"
              download
              className="inline-flex items-center space-x-2 px-8 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-200 bg-[#15203D] hover:bg-[#1C2541] border border-slate-700 rounded-lg transition-all"
            >
              <Download className="w-4 h-4 text-cyan-400" />
              <span>Download Academic CV (PDF)</span>
            </a>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
