import { getFeaturedVideos, getVideos, getCategories, getTestimonials } from '@/lib/cosmic';
import Hero from '@/components/Hero';
import VideoGrid from '@/components/VideoGrid';
import CategoryGrid from '@/components/CategoryGrid';
import TestimonialSection from '@/components/TestimonialSection';
import FeaturedVideo from '@/components/FeaturedVideo';

export default async function HomePage() {
  const [featuredVideos, allVideos, categories, testimonials] = await Promise.all([
    getFeaturedVideos(),
    getVideos(),
    getCategories(),
    getTestimonials(),
  ]);

  const heroFeatured = featuredVideos[0];
  const recentVideos = allVideos.slice(0, 6);

  return (
    <div>
      <Hero />
      
      {heroFeatured && (
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-primary-900">
              Featured Teaching
            </h2>
            <FeaturedVideo video={heroFeatured} />
          </div>
        </section>
      )}

      {categories.length > 0 && (
        <section className="py-16 bg-stone-50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-primary-900">
              Explore Categories
            </h2>
            <p className="text-center text-stone-600 mb-12 max-w-2xl mx-auto">
              Discover content across different themes of faith
            </p>
            <CategoryGrid categories={categories} />
          </div>
        </section>
      )}

      {recentVideos.length > 0 && (
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-primary-900">
              Latest Videos
            </h2>
            <VideoGrid videos={recentVideos} />
          </div>
        </section>
      )}

      {testimonials.length > 0 && (
        <section className="py-16 gradient-bg text-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
              Stories of Impact
            </h2>
            <TestimonialSection testimonials={testimonials.slice(0, 3)} />
          </div>
        </section>
      )}
    </div>
  );
}