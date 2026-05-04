import { getVideos, getCategories } from '@/lib/cosmic';
import VideoGrid from '@/components/VideoGrid';

export default async function VideosPage() {
  const [videos, categories] = await Promise.all([getVideos(), getCategories()]);

  return (
    <div className="py-16 bg-stone-50 min-h-screen">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-primary-900 mb-4">
            All Videos
          </h1>
          <p className="text-stone-600 max-w-2xl mx-auto">
            Explore our complete collection of faith-driven content
          </p>
        </div>

        {categories.length > 0 && (
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {categories.map((cat) => (
              <a
                key={cat.id}
                href={`/categories/${cat.slug}`}
                className="px-4 py-2 bg-white rounded-full text-sm font-medium text-primary-900 hover:bg-primary-100 transition-colors shadow-sm"
              >
                {cat.metadata?.icon} {cat.metadata?.name || cat.title}
              </a>
            ))}
          </div>
        )}

        {videos.length > 0 ? (
          <VideoGrid videos={videos} />
        ) : (
          <p className="text-center text-stone-600">No videos available yet.</p>
        )}
      </div>
    </div>
  );
}