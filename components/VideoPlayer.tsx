'use client';

import { useState } from 'react';

interface VideoPlayerProps {
  videoUrl: string;
  thumbnail?: { url: string; imgix_url: string };
  title: string;
}

function getEmbedUrl(url: string): string | null {
  if (!url) return null;
  
  // YouTube
  const ytMatch = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/shorts\/)([^&\n?#]+)/);
  if (ytMatch && ytMatch[1]) {
    return `https://www.youtube.com/embed/${ytMatch[1]}`;
  }
  
  // Vimeo
  const vimeoMatch = url.match(/vimeo\.com\/(\d+)/);
  if (vimeoMatch && vimeoMatch[1]) {
    return `https://player.vimeo.com/video/${vimeoMatch[1]}`;
  }
  
  return url;
}

export default function VideoPlayer({ videoUrl, thumbnail, title }: VideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const embedUrl = getEmbedUrl(videoUrl);

  if (!videoUrl) {
    return (
      <div className="aspect-video bg-stone-100 rounded-xl flex items-center justify-center">
        <p className="text-stone-500">No video available</p>
      </div>
    );
  }

  if (isPlaying && embedUrl) {
    return (
      <div className="aspect-video rounded-xl overflow-hidden shadow-lg">
        <iframe
          src={`${embedUrl}?autoplay=1`}
          title={title}
          className="w-full h-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <div className="relative aspect-video rounded-xl overflow-hidden shadow-lg bg-stone-900 group cursor-pointer" onClick={() => setIsPlaying(true)}>
      {thumbnail ? (
        <img
          src={`${thumbnail.imgix_url}?w=1600&h=900&fit=crop&auto=format,compress`}
          alt={title}
          className="w-full h-full object-cover"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center bg-primary-900">
          <span className="text-8xl">🎬</span>
        </div>
      )}
      <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors flex items-center justify-center">
        <div className="w-24 h-24 bg-white/95 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-2xl">
          <svg className="w-12 h-12 text-primary-900 ml-2" fill="currentColor" viewBox="0 0 20 20">
            <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
          </svg>
        </div>
      </div>
    </div>
  );
}