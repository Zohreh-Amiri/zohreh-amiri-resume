import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'cyan' | 'blue' | 'emerald' | 'amber' | 'slate';
  size?: 'sm' | 'md';
}

export default function Badge({ children, variant = 'slate', size = 'sm' }: BadgeProps) {
  const variantStyles = {
    cyan: 'bg-cyan-950/70 text-cyan-300 border-cyan-800/60',
    blue: 'bg-blue-950/70 text-blue-300 border-blue-800/60',
    emerald: 'bg-emerald-950/70 text-emerald-300 border-emerald-800/60',
    amber: 'bg-amber-950/70 text-amber-300 border-amber-800/60',
    slate: 'bg-slate-800/70 text-slate-300 border-slate-700',
  };

  const sizeStyles = {
    sm: 'px-2.5 py-0.5 text-xs',
    md: 'px-3 py-1 text-xs sm:text-sm',
  };

  return (
    <span
      className={`inline-flex items-center font-medium rounded border ${variantStyles[variant]} ${sizeStyles[size]}`}
    >
      {children}
    </span>
  );
}
