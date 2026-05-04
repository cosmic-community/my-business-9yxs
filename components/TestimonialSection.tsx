import { Testimonial } from '@/types';

export default function TestimonialSection({ testimonials }: { testimonials: Testimonial[] }) {
  if (!testimonials || testimonials.length === 0) return null;

  return (
    <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
      {testimonials.map((testimonial) => {
        const name = testimonial.metadata?.name || testimonial.title;
        const location = testimonial.metadata?.location || '';
        const text = testimonial.metadata?.testimonial || '';
        const photo = testimonial.metadata?.photo;

        return (
          <div key={testimonial.id} className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
            <div className="flex items-center gap-4 mb-4">
              {photo ? (
                <img
                  src={`${photo.imgix_url}?w=160&h=160&fit=crop&auto=format,compress`}
                  alt={name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-white/30"
                />
              ) : (
                <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center text-2xl">
                  👤
                </div>
              )}
              <div>
                <h3 className="font-bold text-white">{name}</h3>
                {location && <p className="text-sm text-stone-200">{location}</p>}
              </div>
            </div>
            {text && (
              <p className="text-stone-100 italic leading-relaxed text-sm">"{text}"</p>
            )}
          </div>
        );
      })}
    </div>
  );
}