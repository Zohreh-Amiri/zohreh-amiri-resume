'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { X, ZoomIn, Download, ExternalLink } from 'lucide-react';
import { MediaItem } from '@/lib/types';

interface MediaLightboxProps {
  media: MediaItem;
}

export default function MediaLightbox({ media }: MediaLightboxProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div
        onClick={() => setIsOpen(true)}
        className="group relative cursor-pointer overflow-hidden rounded-xl bg-[#0F172A] border border-[#1E293B] hover:border-cyan-500/60 transition-all duration-300 shadow-md hover:shadow-cyan-950/20"
      >
        <div className="relative aspect-[16/10] bg-[#070C18] flex items-center justify-center overflow-hidden">
          {media.category === 'Image' ? (
            <img
              src={media.url}
              alt={media.altText}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div className="p-8 text-center text-slate-400">
              <span className="text-4xl block mb-2">📄</span>
              <span className="text-xs font-semibold text-slate-300">{media.title}</span>
            </div>
          )}

          <div className="absolute inset-0 bg-[#0B132B]/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <span className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-cyan-900/90 text-cyan-200 text-xs font-medium border border-cyan-500/40">
              <ZoomIn className="w-3.5 h-3.5" />
              <span>Expand Visual</span>
            </span>
          </div>
        </div>

        <div className="p-4">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
            <span className="px-2 py-0.5 rounded bg-[#1C2541] text-cyan-300 font-mono text-[10px]">
              {media.album || media.category}
            </span>
            <span>{(media.sizeBytes / 1024).toFixed(0)} KB</span>
          </div>
          <h4 className="font-serif text-sm font-semibold text-slate-100 group-hover:text-cyan-300 transition-colors line-clamp-1">
            {media.title}
          </h4>
          {media.caption && (
            <p className="mt-1 text-xs text-slate-400 line-clamp-2 leading-relaxed">
              {media.caption}
            </p>
          )}
        </div>
      </div>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
          <div className="relative max-w-5xl w-full bg-[#0B132B] border border-slate-700 rounded-2xl overflow-hidden shadow-2xl">
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800">
              <div>
                <h3 className="font-serif text-lg font-bold text-slate-100">
                  {media.title}
                </h3>
                <p className="text-xs text-cyan-400">{media.album} &bull; {media.mimeType}</p>
              </div>
              <div className="flex items-center space-x-3">
                <a
                  href={media.url}
                  download={media.filename}
                  className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded transition-colors"
                  title="Download File"
                >
                  <Download className="w-5 h-5" />
                </a>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>

            {/* Media Body */}
            <div className="p-6 flex items-center justify-center max-h-[75vh] overflow-auto bg-[#070C18]">
              {media.category === 'Image' ? (
                <img
                  src={media.url}
                  alt={media.altText}
                  className="max-h-[65vh] w-auto object-contain rounded shadow"
                />
              ) : media.category === 'Video' ? (
                <video controls className="max-h-[65vh] w-full rounded">
                  <source src={media.url} type={media.mimeType} />
                  Your browser does not support the video tag.
                </video>
              ) : (
                <iframe
                  src={media.url}
                  className="w-full h-[60vh] rounded border border-slate-800"
                  title={media.title}
                />
              )}
            </div>

            {/* Caption */}
            {media.caption && (
              <div className="px-6 py-3 bg-[#0B132B] border-t border-slate-800 text-xs text-slate-300">
                <span className="font-semibold text-slate-100">Caption: </span>
                {media.caption}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
