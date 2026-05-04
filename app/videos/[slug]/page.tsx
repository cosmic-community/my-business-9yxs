// app/videos/[slug]/page.tsx
import { getVideoBySlug, getVideos } from '@/lib/cosmic';
import { notFound } from 'next/navigation';
import VideoGrid from '@/components/VideoGrid';
import VideoPlayer from '@/components/VideoPlayer';

export default async function VideoDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const video = await getVideoBySlug(slug);

  if (!video) {
    notFound();
  }

  const allVideos = await getVideos();
  const relatedVideos = allVideos.filter((v) => v.id !== video.id).slice(0, 3);

  const platform = video.metadata?.platform || '';
  const videoType = video.metadata?.video_type || '';
  const scripture = video.metadata?.scripture_reference || '';
  const duration = video.metadata?.duration || '';
  const description = video.metadata?.description || '';
  const videoUrl = video.metadata?.video_url || '';
  const thumbnail = video.metadata?.thumbnail;

  return (
    <article className="py-12 bg-white min-h-screen">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="mb-8">
          <div className="flex flex-wrap gap-2 mb-4">
            {platform && (
              <span className="px-3 py-1 bg-primary-100 text-primary-900 rounded-full text-sm font-medium">
                {platform}
              </span>
            )}
            {videoType && (
              <span className="px-3 py-1 bg-accent-100 text-accent-700 rounded-full text-sm font-medium">
                {videoType}
              </span>
            )}
            {duration && (
              <span className="px-3 py-1 bg-stone-100 text-stone-700 rounded-full text-sm font-medium">
                ⏱ {duration}
              </span>
            )}
          </div>
          
          <h1 className="text-3xl md:text-5xl font-bold text-primary-900 mb-4">
            {video.metadata?.title || video.title}
          </h1>
          
          {scripture && (
            <p className="text-accent-600 font-serif text-lg italic mb-6">
              📖 {scripture}
            </p>
          )}
        </div>

        <VideoPlayer videoUrl={videoUrl} thumbnail={thumbnail} title={video.title} />

        {description && (
          <div className="mt-8 prose prose-lg max-w-none text-stone-700">
            <p>{description}</p>
          </div>
        )}

        {relatedVideos.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-primary-900 mb-8">More Videos</h2>
            <VideoGrid videos={relatedVideos} />
          </div>
        )}
      </div>
    </article>
  );
}