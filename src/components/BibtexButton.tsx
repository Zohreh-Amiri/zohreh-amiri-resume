'use client';

import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';

interface BibtexButtonProps {
  id: string;
  bibtex: string;
}

export default function BibtexButton({ id, bibtex }: BibtexButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(bibtex);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <button
      onClick={handleCopy}
      className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded bg-[#15203D] hover:bg-[#1C2541] border border-slate-700 text-slate-200 text-xs font-medium transition-colors"
    >
      {copied ? (
        <>
          <Check className="w-3.5 h-3.5 text-emerald-400" />
          <span className="text-emerald-300">BibTeX Copied</span>
        </>
      ) : (
        <>
          <Copy className="w-3.5 h-3.5 text-cyan-400" />
          <span>Copy BibTeX Citation</span>
        </>
      )}
    </button>
  );
}
