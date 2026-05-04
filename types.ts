export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

export interface Category extends CosmicObject {
  type: 'categories';
  metadata: {
    name?: string;
    description?: string;
    icon?: string;
  };
}

export interface Video extends CosmicObject {
  type: 'videos';
  metadata: {
    title?: string;
    description?: string;
    video_type?: string;
    platform?: string;
    video_url?: string;
    thumbnail?: {
      url: string;
      imgix_url: string;
    };
    duration?: string;
    scripture_reference?: string;
    featured?: boolean;
    category?: Category;
  };
}

export interface Page extends CosmicObject {
  type: 'pages';
  metadata: {
    title?: string;
    content?: string;
    hero_image?: {
      url: string;
      imgix_url: string;
    };
  };
}

export interface Testimonial extends CosmicObject {
  type: 'testimonials';
  metadata: {
    name?: string;
    location?: string;
    testimonial?: string;
    photo?: {
      url: string;
      imgix_url: string;
    };
    related_video?: Video;
  };
}

export interface CosmicResponse<T> {
  objects: T[];
  total: number;
}

export function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error;
}