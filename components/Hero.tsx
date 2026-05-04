import Link from 'next/link';

export default function Hero() {
  return (
    <section className="gradient-bg text-white py-20 md:py-32">
      <div className="container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="text-6xl mb-6">✝️</div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            Faith That Moves Hearts
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-stone-200 max-w-2xl mx-auto">
            Powerful Bible teachings, motivational shorts, and visual storytelling that transform lives
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/videos"
              className="px-8 py-3 bg-white text-primary-900 rounded-full font-semibold hover:bg-stone-100 transition-colors"
            >
              Watch Videos
            </Link>
            <Link
              href="/testimonials"
              className="px-8 py-3 bg-transparent border-2 border-white text-white rounded-full font-semibold hover:bg-white hover:text-primary-900 transition-colors"
            >
              Read Stories
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}