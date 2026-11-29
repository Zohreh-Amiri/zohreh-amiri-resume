'use client';

import React, { useState } from 'react';
import MediaLightbox from '@/components/MediaLightbox';
import { MediaItem } from '@/lib/types';

interface GalleryFilterProps {
  initialMedia: MediaItem[];
}

export default function GalleryFilter({ initialMedia }: GalleryFilterProps) {
  const [selectedAlbum, setSelectedAlbum] = useState<string>('All');

  const albums = ['All', 'Research Diagrams', 'Profile & Identity'];

  const filteredMedia = initialMedia.filter((item) => {
    if (selectedAlbum === 'All') return true;
    return item.album === selectedAlbum;
  });

  return (
    <div>
      {/* Album Filters */}
      <div className="flex flex-wrap items-center gap-2 mb-10">
        {albums.map((album) => (
          <button
            key={album}
            onClick={() => setSelectedAlbum(album)}
            className={`px-4 py-2 rounded-lg text-xs font-medium transition-all ${
              selectedAlbum === album
                ? 'bg-cyan-700 text-white font-semibold shadow'
                : 'bg-[#0F172A] text-slate-400 hover:text-white border border-[#1E293B]'
            }`}
          >
            {album}
          </button>
        ))}
      </div>

      {/* Media Items Grid with Lightbox */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredMedia.map((item) => (
          <MediaLightbox key={item.id} media={item} />
        ))}
      </div>
    </div>
  );
}
