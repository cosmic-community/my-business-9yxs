import { Testimonial } from '@/types';

export default function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  if (!testimonial) return null;

  const name = testimonial.metadata?.name || testimonial.title;
  const location = testimonial.metadata?.location || '';
  const text = testimonial.metadata?.testimonial || '';
  const photo = testimonial.metadata?.photo;

  return (
    <article className="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-shadow">
      <div className="flex items-center gap-4 mb-4">
        {photo ? (
          <img
            src={`${photo.imgix_url}?w=160&h=160&fit=crop&auto=format,compress`}
            alt={name}
            className="w-16 h-16 rounded-full object-cover"
          />
        ) : (
          <div className="w-16 h-16 rounded-full bg-primary-100 flex items-center justify-center text-2xl">
            👤
          </div>
        )}
        <div>
          <h3 className="font-bold text-primary-900">{name}</h3>
          {location && <p className="text-sm text-stone-500">{location}</p>}
        </div>
      </div>
      
      {text && (
        <p className="text-stone-700 italic leading-relaxed">"{text}"</p>
      )}
    </article>
  );
}