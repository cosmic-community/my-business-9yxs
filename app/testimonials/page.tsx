import { getTestimonials } from '@/lib/cosmic';
import TestimonialCard from '@/components/TestimonialCard';

export default async function TestimonialsPage() {
  const testimonials = await getTestimonials();

  return (
    <div className="py-16 bg-stone-50 min-h-screen">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-primary-900 mb-4">
            Stories of Faith
          </h1>
          <p className="text-stone-600 text-lg">
            Hear how God is moving through our community
          </p>
        </div>

        {testimonials.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>
        ) : (
          <p className="text-center text-stone-600">No testimonials yet.</p>
        )}
      </div>
    </div>
  );
}