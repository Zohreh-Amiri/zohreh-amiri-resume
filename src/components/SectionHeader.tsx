import React from 'react';

interface SectionHeaderProps {
  badge?: string;
  title: string;
  subtitle?: string;
  description?: string;
  centered?: boolean;
}

export default function SectionHeader({
  badge,
  title,
  subtitle,
  description,
  centered = false,
}: SectionHeaderProps) {
  return (
    <div className={`mb-12 ${centered ? 'text-center mx-auto max-w-3xl' : 'max-w-4xl'}`}>
      {badge && (
        <span className="inline-block px-3 py-1 mb-3 text-xs font-semibold tracking-wider uppercase text-cyan-400 bg-cyan-950/80 border border-cyan-800/60 rounded-full">
          {badge}
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl font-serif font-bold text-slate-100 tracking-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-2 text-base sm:text-lg font-serif italic text-cyan-300/90">
          {subtitle}
        </p>
      )}
      {description && (
        <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-400">
          {description}
        </p>
      )}
      <div className={`mt-5 h-0.5 w-16 bg-gradient-to-r from-cyan-500 to-transparent ${centered ? 'mx-auto' : ''}`} />
    </div>
  );
}
