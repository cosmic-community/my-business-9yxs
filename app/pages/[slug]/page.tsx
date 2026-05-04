// app/pages/[slug]/page.tsx
import { getPageBySlug } from '@/lib/cosmic';
import { notFound } from 'next/navigation';

export default async function DynamicPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = await getPageBySlug(slug);

  if (!page) {
    notFound();
  }

  const heroImage = page.metadata?.hero_image;
  const content = page.metadata?.content || '';
  const title = page.metadata?.title || page.title;

  return (
    <article className="bg-white min-h-screen">
      {heroImage && (
        <div className="relative h-64 md:h-96 overflow-hidden">
          <img
            src={`${heroImage.imgix_url}?w=2000&h=800&fit=crop&auto=format,compress`}
            alt={title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <h1 className="text-4xl md:text-6xl font-bold text-white text-center px-4">
              {title}
            </h1>
          </div>
        </div>
      )}

      <div className="container mx-auto px-4 py-12 max-w-4xl">
        {!heroImage && (
          <h1 className="text-4xl md:text-5xl font-bold text-primary-900 mb-8 text-center">
            {title}
          </h1>
        )}
        
        <div
          className="prose prose-lg max-w-none text-stone-700"
          dangerouslySetInnerHTML={{ __html: content }}
        />
      </div>
    </article>
  );
}