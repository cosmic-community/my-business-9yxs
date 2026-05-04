import Link from 'next/link';
import { Video } from '@/types';

export default function VideoCard({ video }: { video: Video }) {
  if (!video) return null;

  const thumbnail = video.metadata?.thumbnail;
  const platform = video.metadata?.platform || '';
  const duration = video.metadata?.duration || '';
  const videoType = video.metadata?.video_type || '';
  const title = video.metadata?.title || video.title;
  const scripture = video.metadata?.scripture_reference || '';

  return (
    <Link href={`/videos/${video.slug}`} className="group block">
      <article className="bg-white rounded-xl overflow-hidden shadow-sm video-card-hover">
        <div className="relative aspect-video bg-stone-200 overflow-hidden">
          {thumbnail ? (
            <img
              src={`${thumbnail.imgix_url}?w=800&h=450&fit=crop&auto=format,compress`}
              alt={title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-primary-100">
              <span className="text-6xl">🎬</span>
            </div>
          )}
          
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
            <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <svg className="w-8 h-8 text-primary-900 ml-1" fill="currentColor" viewBox="0 0 20 20">
                <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
              </svg>
            </div>
          </div>

          {duration && (
            <span className="absolute bottom-2 right-2 px-2 py-1 bg-black/70 text-white text-xs rounded">
              {duration}
            </span>
          )}
          
          {platform && (
            <span className="absolute top-2 left-2 px-2 py-1 bg-white/90 text-primary-900 text-xs rounded font-medium">
              {platform}
            </span>
          )}
        </div>

        <div className="p-5">
          {videoType && (
            <span className="text-xs font-medium text-accent-600 uppercase tracking-wide">
              {videoType}
            </span>
          )}
          <h3 className="font-bold text-lg text-primary-900 mt-1 line-clamp-2 group-hover:text-primary-700 transition-colors">
            {title}
          </h3>
          {scripture && (
            <p className="text-sm text-stone-600 mt-2 italic">📖 {scripture}</p>
          )}
        </div>
      </article>
    </Link>
  );
}