import Link from 'next/link';
import { Video } from '@/types';

export default function FeaturedVideo({ video }: { video: Video }) {
  if (!video) return null;

  const thumbnail = video.metadata?.thumbnail;
  const title = video.metadata?.title || video.title;
  const description = video.metadata?.description || '';
  const scripture = video.metadata?.scripture_reference || '';
  const duration = video.metadata?.duration || '';
  const platform = video.metadata?.platform || '';

  return (
    <Link href={`/videos/${video.slug}`} className="group block max-w-6xl mx-auto">
      <div className="grid md:grid-cols-2 gap-8 items-center bg-stone-50 rounded-2xl overflow-hidden shadow-lg">
        <div className="relative aspect-video md:aspect-auto md:h-full bg-stone-200">
          {thumbnail ? (
            <img
              src={`${thumbnail.imgix_url}?w=1200&h=800&fit=crop&auto=format,compress`}
              alt={title}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-primary-100">
              <span className="text-8xl">🎬</span>
            </div>
          )}
          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center">
            <div className="w-20 h-20 bg-white/95 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
              <svg className="w-10 h-10 text-primary-900 ml-1" fill="currentColor" viewBox="0 0 20 20">
                <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="p-8 md:p-12">
          <div className="flex flex-wrap gap-2 mb-4">
            {platform && (
              <span className="px-3 py-1 bg-primary-100 text-primary-900 rounded-full text-xs font-semibold">
                {platform}
              </span>
            )}
            {duration && (
              <span className="px-3 py-1 bg-stone-200 text-stone-700 rounded-full text-xs font-semibold">
                ⏱ {duration}
              </span>
            )}
          </div>

          <h3 className="text-2xl md:text-3xl font-bold text-primary-900 mb-4 group-hover:text-primary-700 transition-colors">
            {title}
          </h3>

          {scripture && (
            <p className="text-accent-600 font-serif italic mb-4">📖 {scripture}</p>
          )}

          {description && (
            <p className="text-stone-600 line-clamp-3 mb-6">{description}</p>
          )}

          <span className="inline-flex items-center gap-2 text-primary-900 font-semibold">
            Watch Now
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </span>
        </div>
      </div>
    </Link>
  );
}