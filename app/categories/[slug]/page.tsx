// app/categories/[slug]/page.tsx
import { getCategoryBySlug, getVideosByCategory } from '@/lib/cosmic';
import { notFound } from 'next/navigation';
import VideoGrid from '@/components/VideoGrid';

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const videos = await getVideosByCategory(category.id);

  return (
    <div className="py-16 bg-stone-50 min-h-screen">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 max-w-3xl mx-auto">
          <div className="text-6xl mb-4">{category.metadata?.icon || '🏷️'}</div>
          <h1 className="text-4xl md:text-5xl font-bold text-primary-900 mb-4">
            {category.metadata?.name || category.title}
          </h1>
          {category.metadata?.description && (
            <p className="text-stone-600 text-lg">{category.metadata.description}</p>
          )}
        </div>

        {videos.length > 0 ? (
          <VideoGrid videos={videos} />
        ) : (
          <p className="text-center text-stone-600">No videos in this category yet.</p>
        )}
      </div>
    </div>
  );
}