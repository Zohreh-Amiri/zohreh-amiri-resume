import React from 'react';
import type { Metadata } from 'next';
import PublicLayout from '@/components/PublicLayout';
import SectionHeader from '@/components/SectionHeader';
import Badge from '@/components/Badge';
import {
  Download,
  Mail,
  ExternalLink,
  Code2,
  BarChart3,
  TrendingUp,
  Briefcase,
  CheckCircle2,
  Award,
  Globe2,
  MapPin,
  Clock,
  FolderGit2,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Zohreh Amiri Sardari | Data Analyst & Visualization Specialist',
  description:
    'Industry and freelance business analytics portfolio of Zohreh Amiri Sardari. Python, R, SQL, Power BI, Tableau, ETL pipelines, and predictive forecasting for remote and EU contract roles.',
};

const skillCategories = [
  {
    title: 'Programming & Querying',
    subtitle: 'Automated pipelines, statistical computing, and relational data retrieval',
    icon: Code2,
    variant: 'cyan' as const,
    skills: [
      'Python (Pandas, NumPy, Matplotlib, Scikit-learn)',
      'R (dplyr, ggplot2, readr, randomForest)',
      'SQL (DataCamp Certified)',
    ],
  },
  {
    title: 'BI & Visualization',
    subtitle: 'Executive reporting, self-service dashboards, and stakeholder storytelling',
    icon: BarChart3,
    variant: 'blue' as const,
    skills: [
      'Power BI',
      'Tableau',
      'Microsoft Excel (Advanced Reporting & Dashboards)',
    ],
  },
  {
    title: 'Analytics & Modeling',
    subtitle: 'Production insights, forecasting models, and decision metrics',
    icon: TrendingUp,
    variant: 'emerald' as const,
    skills: [
      'Exploratory Data Analysis (EDA)',
      'Data Cleaning & ETL',
      'Predictive Modeling',
      'Time-Series Forecasting',
      'KPI & Business Metrics',
    ],
  },
];

const coreExperiences = [
  {
    role: 'Independent Data Analyst & Analytics Consultant',
    company: 'Self-Employed (Remote)',
    period: '2018 – Present',
    badge: 'Remote Consulting',
    badgeVariant: 'cyan' as const,
    bullets: [
      'Built time-series and predictive ML models in Python & R, improving client sales forecasting accuracy by 15% and decision-making efficiency by 25%.',
      'Executed end-to-end analytics pipelines, EDA, and multivariate statistical modeling for regional development and health tourism initiatives.',
    ],
  },
  {
    role: 'Data Analyst & Visualization Specialist (Contract)',
    company: 'Copychi (Hamoun Information Age Tech & Innovation Co.) (Remote)',
    period: '2018 – 2024',
    badge: 'Remote Contract',
    badgeVariant: 'blue' as const,
    bullets: [
      'Served as the sole analytics and reporting specialist, independently owning end-to-end B2B client reporting.',
      'Designed interactive dashboards and visual reports in Power BI, Tableau, Excel, Python, and R.',
    ],
  },
  {
    role: 'Data Analyst & Data Mining Specialist',
    company: 'Arnika ICT',
    period: '2018',
    badge: 'Full-Time Analytics',
    badgeVariant: 'emerald' as const,
    bullets: [
      'Retail & Inventory Analytics (Refah Chain Stores): Modeled sales, financial, and supply chain datasets to optimize inventory control and reduce holding costs.',
      'Road Safety Big Data Analytics: End-to-end data mining and spatial/statistical analysis using Python and SPSS.',
    ],
  },
];

const earlierExperiences = [
  {
    role: 'Accountant',
    organization: 'Mahan Afra Nirou Co.',
    period: '2013 – 2016',
  },
  {
    role: 'Accountant',
    organization: 'Maziyar Home Appliances Co. (LG Authorized Dealership)',
    period: '2012 – 2013',
  },
  {
    role: 'Smart Home & Digital Product Specialist',
    organization: 'Samsung Authorized Dealership',
    period: '2011 – 2012',
  },
];

const completedCertifications = [
  { name: 'SQL for Data Science', issuer: 'DataCamp' },
  { name: 'Power BI Fundamentals', issuer: 'DataCamp' },
  { name: 'Tableau for Data Visualization', issuer: 'DataCamp' },
  { name: 'SPSS', issuer: '60 Hours' },
];

const inProgressCertifications = [
  { name: 'Google Business Analytics', issuer: 'Coursera' },
  { name: 'Machine Learning & Python Track', issuer: 'DataCamp' },
];

const languages = [
  { name: 'English', level: 'C1' },
  { name: 'Turkish', level: 'C1' },
  { name: 'Persian', level: 'Native' },
];

export default function AnalyticsPortfolioPage() {
  return (
    <PublicLayout>
      {/* 1. HERO SECTION */}
      <section
        id="overview"
        className="relative overflow-hidden bg-gradient-to-b from-[#0B132B] via-[#0B132B] to-[#070C18] border-b border-[#1C2541] py-20 lg:py-24"
      >
        <div className="absolute inset-0 opacity-5 pointer-events-none bg-[radial-gradient(#38BDF8_1px,transparent_1px)] [background-size:24px_24px]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            <div className="lg:col-span-8 space-y-6">
              <div className="inline-flex flex-wrap items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-950/70 border border-emerald-800/60 text-emerald-300 text-xs font-semibold uppercase tracking-wider">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Available for Remote &amp; EU Contract Roles</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-slate-100 tracking-tight leading-[1.15]">
                Zohreh Amiri Sardari
              </h1>

              <p className="text-lg sm:text-xl font-serif text-cyan-300 font-medium leading-relaxed">
                Data Analyst &amp; Visualization Specialist | Business Analytics Consultant
              </p>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                Transforming complex datasets into actionable business intelligence, interactive dashboards, and predictive models. Based in Antalya, Türkiye (GMT+3) — Available for Remote &amp; EU Contract roles.
              </p>

              {/* Primary & Secondary CTAs */}
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <a
                  href="/Zohreh_Amiri_Sardari_Industry_Resume.pdf"
                  download
                  className="inline-flex items-center space-x-2 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white bg-cyan-700 hover:bg-cyan-600 rounded-lg shadow-lg hover:shadow-cyan-900/40 transition-all"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Industry Resume (PDF)</span>
                </a>

                <a
                  href="https://github.com/Zohreh-Amiri"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-slate-200 bg-[#15203D] hover:bg-[#1C2541] border border-slate-700 rounded-lg transition-all"
                >
                  <FolderGit2 className="w-4 h-4 text-cyan-400" />
                  <span>GitHub</span>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                </a>

                <a
                  href="mailto:Amiri_zohreh@hotmail.com"
                  className="inline-flex items-center space-x-2 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-slate-200 bg-[#0F172A] hover:bg-[#1C2541] border border-slate-700 rounded-lg transition-all"
                >
                  <Mail className="w-4 h-4 text-cyan-400" />
                  <span>Contact</span>
                </a>
              </div>

              <div className="pt-4 border-t border-[#1C2541] flex flex-wrap items-center gap-6 text-xs text-slate-400">
                <span className="inline-flex items-center space-x-1.5">
                  <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Antalya, Türkiye</span>
                </span>
                <span className="inline-flex items-center space-x-1.5 font-mono">
                  <Clock className="w-3.5 h-3.5 text-cyan-400" />
                  <span>GMT+3 (EU Business Hours Overlap)</span>
                </span>
                <span className="inline-flex items-center space-x-1.5">
                  <Mail className="w-3.5 h-3.5 text-cyan-400" />
                  <a
                    href="mailto:Amiri_zohreh@hotmail.com"
                    className="hover:text-cyan-300 transition-colors"
                  >
                    Amiri_zohreh@hotmail.com
                  </a>
                </span>
              </div>
            </div>

            {/* Right Consulting Highlights Card */}
            <div className="lg:col-span-4">
              <div className="p-6 rounded-2xl bg-[#0F172A] border border-[#1E293B] shadow-2xl space-y-5">
                <div className="border-b border-slate-800 pb-4">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-400 block">
                    Recruiter Snapshot
                  </span>
                  <h2 className="font-serif text-xl font-bold text-slate-100 mt-1">
                    Analytics Delivery &amp; Impact
                  </h2>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3.5 rounded-xl bg-[#0B132B] border border-slate-800">
                    <span className="text-2xl font-serif font-bold text-cyan-400 block">+15%</span>
                    <span className="text-[11px] text-slate-300 leading-snug block mt-1">
                      Sales Forecasting Accuracy
                    </span>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#0B132B] border border-slate-800">
                    <span className="text-2xl font-serif font-bold text-emerald-400 block">+25%</span>
                    <span className="text-[11px] text-slate-300 leading-snug block mt-1">
                      Decision-Making Efficiency
                    </span>
                  </div>
                </div>

                <div className="space-y-2.5 text-xs text-slate-300">
                  <div className="flex items-start space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>6+ years owning remote B2B analytics &amp; client reporting (2018–Present)</span>
                  </div>
                  <div className="flex items-start space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>Full pipeline ownership: ETL, EDA, predictive modeling &amp; BI dashboards</span>
                  </div>
                  <div className="flex items-start space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>Fluent communication: English (C1), Turkish (C1), Persian (Native)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CORE TECHNICAL SKILLS */}
      <section id="skills" className="py-20 bg-[#070C18] border-b border-[#1C2541]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Technical Stack"
            title="Core Technical Skills"
            subtitle="Production-ready capabilities spanning querying, statistical programming, ETL, and executive BI"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {skillCategories.map((group) => {
              const Icon = group.icon;
              return (
                <div
                  key={group.title}
                  className="p-6 sm:p-7 rounded-2xl bg-[#0F172A] border border-[#1E293B] hover:border-cyan-500/40 transition-all shadow-lg flex flex-col justify-between space-y-5"
                >
                  <div>
                    <div className="flex items-center space-x-3 mb-3">
                      <div className="w-10 h-10 rounded-lg bg-cyan-950/80 border border-cyan-800/50 flex items-center justify-center text-cyan-400 shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="font-serif text-xl font-bold text-slate-100">
                        {group.title}
                      </h3>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed mb-5">
                      {group.subtitle}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {group.skills.map((skill) => (
                        <Badge key={skill} variant={group.variant} size="md">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. PROFESSIONAL EXPERIENCE */}
      <section id="experience" className="py-20 bg-[#0B132B]/50 border-b border-[#1C2541]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Career History"
            title="Professional Experience"
            subtitle="Reverse chronological analytics consulting, B2B reporting, retail data mining, and financial operations"
          />

          <div className="relative border-l-2 border-[#1E293B] ml-3 sm:ml-6 space-y-8">
            {coreExperiences.map((exp) => (
              <div key={`${exp.role}-${exp.period}`} className="relative pl-6 sm:pl-10">
                <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-[#0B132B] border-2 border-cyan-400" />

                <div className="p-6 sm:p-8 rounded-2xl bg-[#0F172A] border border-[#1E293B] hover:border-cyan-500/40 transition-all shadow-lg space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant={exp.badgeVariant}>{exp.badge}</Badge>
                      <span className="text-xs font-mono text-cyan-400 font-semibold">
                        {exp.period}
                      </span>
                    </div>
                    <span className="text-xs text-slate-300 font-medium">{exp.company}</span>
                  </div>

                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-slate-100">
                    {exp.role}
                  </h3>

                  <ul className="space-y-2.5 text-sm text-slate-300 leading-relaxed">
                    {exp.bullets.map((bullet, idx) => (
                      <li key={idx} className="flex items-start space-x-2.5">
                        <CheckCircle2 className="w-4 h-4 text-cyan-400 mt-1 shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}

            {/* Earlier Financial & Retail Experience (Compact List) */}
            <div className="relative pl-6 sm:pl-10">
              <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-[#0B132B] border-2 border-slate-500" />

              <div className="p-6 rounded-2xl bg-[#0F172A]/90 border border-[#1E293B] space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <h3 className="font-serif text-lg font-bold text-slate-100 flex items-center space-x-2">
                    <Briefcase className="w-4 h-4 text-cyan-400" />
                    <span>Earlier Financial &amp; Retail Experience</span>
                  </h3>
                  <span className="text-xs font-mono text-slate-400">2011 – 2016</span>
                </div>

                <ul className="divide-y divide-slate-800/80 text-sm">
                  {earlierExperiences.map((item) => (
                    <li
                      key={`${item.role}-${item.period}`}
                      className="py-2.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1"
                    >
                      <span className="text-slate-200 font-medium">
                        {item.role} <span className="text-slate-400">&mdash; {item.organization}</span>
                      </span>
                      <span className="text-xs font-mono text-cyan-400 shrink-0">
                        {item.period}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SELECTED ANALYTICS PROJECTS */}
      <section id="projects" className="py-20 bg-[#070C18] border-b border-[#1C2541]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Applied Work"
            title="Selected Analytics Projects"
            subtitle="Open-source analytical code, forecasting pipelines, and executive visualizations"
          />

          <div className="max-w-3xl">
            <div className="p-8 rounded-2xl bg-[#0F172A] border border-[#1E293B] hover:border-cyan-500/50 transition-all shadow-xl space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="cyan">Retail Forecasting</Badge>
                  <Badge variant="blue">R Programming</Badge>
                </div>
                <span className="text-xs font-mono text-slate-400">GitHub Repository</span>
              </div>

              <h3 className="font-serif text-2xl font-bold text-slate-100">
                Walmart Sales Forecasting &amp; Retail Analysis (R)
              </h3>

              <p className="text-sm text-slate-300 leading-relaxed">
                Regression modeling, feature engineering, seasonal trend detection, and business visualizations built in R (<code className="text-cyan-300">dplyr</code>, <code className="text-cyan-300">ggplot2</code>, <code className="text-cyan-300">readr</code>) to identify holiday demand spikes and retail performance drivers across store departments.
              </p>

              <div className="pt-4 border-t border-[#1C2541] flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2 text-xs font-mono text-slate-400">
                  <span className="px-2.5 py-1 rounded bg-[#0B132B] border border-slate-800">Regression</span>
                  <span className="px-2.5 py-1 rounded bg-[#0B132B] border border-slate-800">Feature Engineering</span>
                  <span className="px-2.5 py-1 rounded bg-[#0B132B] border border-slate-800">Seasonal Trends</span>
                </div>

                <a
                  href="https://github.com/Zohreh-Amiri/walmart-sales-analysis-r"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white bg-cyan-700 hover:bg-cyan-600 rounded-lg transition-all"
                >
                  <FolderGit2 className="w-4 h-4" />
                  <span>View Repository on GitHub</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CERTIFICATIONS & LANGUAGES */}
      <section id="certifications" className="py-20 bg-[#0B132B]/40 border-b border-[#1C2541]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Credentials"
            title="Certifications & Languages"
            subtitle="Verified technical credentials and multilingual business communication proficiency"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Completed & In Progress Certifications */}
            <div className="lg:col-span-8 p-6 sm:p-8 rounded-2xl bg-[#0F172A] border border-[#1E293B] space-y-6">
              <div className="flex items-center space-x-2 border-b border-slate-800 pb-3">
                <Award className="w-5 h-5 text-cyan-400" />
                <h3 className="font-serif text-xl font-bold text-slate-100">
                  Technical Certifications
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400 block">
                    Completed
                  </span>
                  <ul className="space-y-2.5 text-sm text-slate-200">
                    {completedCertifications.map((cert) => (
                      <li
                        key={cert.name}
                        className="p-3 rounded-xl bg-[#0B132B] border border-slate-800 flex items-center justify-between gap-2"
                      >
                        <span className="font-medium">{cert.name}</span>
                        <Badge variant="emerald">{cert.issuer}</Badge>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-amber-400 block">
                    In Progress
                  </span>
                  <ul className="space-y-2.5 text-sm text-slate-200">
                    {inProgressCertifications.map((cert) => (
                      <li
                        key={cert.name}
                        className="p-3 rounded-xl bg-[#0B132B] border border-slate-800 flex items-center justify-between gap-2"
                      >
                        <span className="font-medium">{cert.name}</span>
                        <Badge variant="amber">{cert.issuer}</Badge>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Languages */}
            <div className="lg:col-span-4 p-6 sm:p-8 rounded-2xl bg-[#0F172A] border border-[#1E293B] space-y-5">
              <div className="flex items-center space-x-2 border-b border-slate-800 pb-3">
                <Globe2 className="w-5 h-5 text-cyan-400" />
                <h3 className="font-serif text-xl font-bold text-slate-100">
                  Languages
                </h3>
              </div>

              <ul className="space-y-3">
                {languages.map((lang) => (
                  <li
                    key={lang.name}
                    className="p-3.5 rounded-xl bg-[#0B132B] border border-slate-800 flex items-center justify-between"
                  >
                    <span className="text-sm font-semibold text-slate-100">{lang.name}</span>
                    <Badge variant="cyan">{lang.level}</Badge>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 6. BOTTOM CTA */}
      <section className="py-16 bg-gradient-to-t from-[#0B132B] to-[#070C18]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-slate-100">
            Ready to Support Your Analytics or BI Initiative
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Available for remote European data analyst roles, B2B reporting contracts, and predictive modeling engagements (GMT+3).
          </p>
          <div className="pt-2 flex flex-wrap justify-center items-center gap-4">
            <a
              href="/Zohreh_Amiri_Sardari_Industry_Resume.pdf"
              download
              className="inline-flex items-center space-x-2 px-7 py-3 text-xs font-semibold uppercase tracking-wider text-white bg-cyan-700 hover:bg-cyan-600 rounded-lg shadow-lg transition-all"
            >
              <Download className="w-4 h-4" />
              <span>Download Industry Resume (PDF)</span>
            </a>
            <a
              href="mailto:Amiri_zohreh@hotmail.com"
              className="inline-flex items-center space-x-2 px-7 py-3 text-xs font-semibold uppercase tracking-wider text-slate-200 bg-[#15203D] hover:bg-[#1C2541] border border-slate-700 rounded-lg transition-all"
            >
              <Mail className="w-4 h-4 text-cyan-400" />
              <span>Amiri_zohreh@hotmail.com</span>
            </a>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
