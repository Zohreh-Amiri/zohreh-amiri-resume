'use client';

import React, { useState, useEffect } from 'react';
import { Image as ImageIcon, Upload, Trash2, Copy, Check, CheckCircle2, AlertCircle } from 'lucide-react';
import { MediaItem } from '@/lib/types';

export default function AdminMediaPage() {
  const [media, setMedia] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Upload Form state
  const [file, setFile] = useState<File | null>(null);
  const [title, setTitle] = useState('');
  const [altText, setAltText] = useState('');
  const [caption, setCaption] = useState('');
  const [album, setAlbum] = useState('Research Diagrams');

  useEffect(() => {
    fetch('/api/cms/media')
      .then((res) => res.json())
      .then((data) => {
        if (data.data) setMedia(data.data);
      })
      .finally(() => setLoading(false));
  }, []);

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) {
      setError('Please select a file to upload');
      return;
    }

    setUploading(true);
    setMessage(null);
    setError(null);

    const formData = new FormData();
    formData.append('file', file);
    formData.append('title', title || file.name);
    formData.append('altText', altText || title || file.name);
    formData.append('caption', caption);
    formData.append('album', album);

    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Upload failed');

      setMedia([data.media, ...media]);
      setMessage('File successfully uploaded to persistent storage.');
      setFile(null);
      setTitle('');
      setAltText('');
      setCaption('');
    } catch (err: any) {
      setError(err.message || 'Error uploading file');
    } finally {
      setUploading(false);
    }
  };

  const deleteMediaItem = async (id: string) => {
    if (confirm('Delete this media asset?')) {
      const updated = media.filter((m) => m.id !== id);
      try {
        await fetch('/api/cms/media', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(updated),
        });
        setMedia(updated);
        setMessage('Media asset removed.');
      } catch (e) {
        console.error(e);
      }
    }
  };

  const copyUrl = (id: string, url: string) => {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  if (loading) {
    return <div className="text-slate-400 p-8">Loading media library...</div>;
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between border-b border-slate-800 pb-6">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-cyan-400 block mb-1">
            CMS File Infrastructure
          </span>
          <h1 className="text-3xl font-serif font-bold text-slate-100 flex items-center space-x-2">
            <ImageIcon className="w-7 h-7 text-amber-400" />
            <span>Media Library &amp; File Manager</span>
          </h1>
        </div>
      </div>

      {message && (
        <div className="p-4 rounded-lg bg-emerald-950/80 border border-emerald-700/60 text-emerald-300 text-xs flex items-center space-x-2">
          <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
          <span>{message}</span>
        </div>
      )}

      {error && (
        <div className="p-4 rounded-lg bg-rose-950/80 border border-rose-700/60 text-rose-300 text-xs flex items-center space-x-2">
          <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
          <span>{error}</span>
        </div>
      )}

      {/* Upload Box */}
      <form onSubmit={handleUpload} className="p-8 rounded-2xl bg-[#0F172A] border border-[#1E293B] space-y-6 shadow-xl">
        <h3 className="font-serif text-lg font-bold text-slate-100 border-b border-slate-800 pb-3 flex items-center space-x-2">
          <Upload className="w-5 h-5 text-cyan-400" />
          <span>Upload New Asset to Persistent Storage</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
              Select File (Images, PDF, PPTX, Video) *
            </label>
            <input
              type="file"
              required
              onChange={(e) => setFile(e.target.files ? e.target.files[0] : null)}
              className="w-full text-xs text-slate-400 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-cyan-700 file:text-white hover:file:bg-cyan-600 cursor-pointer"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
              Album / Category
            </label>
            <select
              value={album}
              onChange={(e) => setAlbum(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-[#15203D] border border-slate-700 rounded text-slate-100"
            >
              <option value="Research Diagrams">Research Diagrams</option>
              <option value="Profile & Identity">Profile &amp; Identity</option>
              <option value="Presentations">Presentations</option>
              <option value="Documents & Papers">Documents &amp; Papers</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
              Asset Title
            </label>
            <input
              type="text"
              placeholder="e.g. SEM Latent Construct Model"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-[#15203D] border border-slate-700 rounded text-slate-100"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
              SEO Alt Text
            </label>
            <input
              type="text"
              placeholder="Descriptive text for accessibility &amp; image SEO"
              value={altText}
              onChange={(e) => setAltText(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-[#15203D] border border-slate-700 rounded text-slate-100"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={uploading}
          className="inline-flex items-center space-x-2 px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-white bg-cyan-700 hover:bg-cyan-600 disabled:opacity-50 rounded-lg shadow"
        >
          <Upload className="w-4 h-4" />
          <span>{uploading ? 'Processing File...' : 'Upload & Register Asset'}</span>
        </button>
      </form>

      {/* Media Library Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {media.map((item) => (
          <div
            key={item.id}
            className="p-4 rounded-xl bg-[#0F172A] border border-[#1E293B] space-y-3 shadow-md"
          >
            <div className="aspect-[16/10] bg-[#070C18] rounded-lg overflow-hidden flex items-center justify-center p-2">
              {item.category === 'Image' ? (
                <img src={item.url} alt={item.altText} className="max-h-full max-w-full object-contain" />
              ) : (
                <span className="text-3xl">📄</span>
              )}
            </div>

            <div className="space-y-1">
              <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-wider">
                {item.album} &bull; {(item.sizeBytes / 1024).toFixed(0)} KB
              </span>
              <h4 className="font-serif text-sm font-semibold text-slate-100 line-clamp-1">
                {item.title}
              </h4>
              <p className="text-[11px] text-slate-400 font-mono truncate">{item.url}</p>
            </div>

            <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
              <button
                onClick={() => copyUrl(item.id, item.url)}
                className="text-xs text-cyan-400 hover:text-cyan-300 flex items-center space-x-1"
              >
                {copiedId === item.id ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-300">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy URL</span>
                  </>
                )}
              </button>

              <button
                onClick={() => deleteMediaItem(item.id)}
                className="text-xs text-rose-400 hover:text-rose-300 flex items-center space-x-1"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
