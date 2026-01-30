export type PostCategory = 'web' | 'design' | 'video' | 'motion' | 'creativity';

export interface PostI18n {
  title?: string;
  excerpt?: string;
  content?: string;
  tags?: string[];
  seo?: {
    title?: string;
    description?: string;
    canonical?: string;
    ogImage?: string;
  };
}

export interface Post {
  id: number;
  slug: string;

  title: string;
  excerpt: string;
  content: string; // markdown ou html (au choix)

  category: PostCategory;

  coverImage: string;

  publishedAt: string; // ISO "2026-01-18"
  updatedAt?: string; // ISO

  readTimeMinutes: number;
  tags: string[];

  featured?: boolean;

  // SEO
  seo: {
    title?: string;
    description?: string;
    canonical?: string;
    ogImage?: string;
  };

  // Optional translations
  i18n?: {
    fr?: PostI18n;
  };
}
