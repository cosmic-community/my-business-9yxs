import Link from 'next/link';
import { Category } from '@/types';

export default function CategoryGrid({ categories }: { categories: Category[] }) {
  if (!categories || categories.length === 0) return null;

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
      {categories.map((category) => {
        const name = category.metadata?.name || category.title;
        const icon = category.metadata?.icon || '🏷️';
        const description = category.metadata?.description || '';

        return (
          <Link
            key={category.id}
            href={`/categories/${category.slug}`}
            className="group bg-white rounded-xl p-6 text-center shadow-sm hover:shadow-lg transition-all hover:-translate-y-1"
          >
            <div className="text-5xl mb-3">{icon}</div>
            <h3 className="font-bold text-primary-900 mb-2 group-hover:text-primary-700">
              {name}
            </h3>
            {description && (
              <p className="text-sm text-stone-600 line-clamp-2">{description}</p>
            )}
          </Link>
        );
      })}
    </div>
  );
}