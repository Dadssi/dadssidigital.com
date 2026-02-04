import { useMemo, useState } from 'react';
import { cn } from '@/lib/utils';
import { useTranslation } from 'react-i18next';

type GalleryImage = {
  src: string;
  alt?: string;
};

export function ProjectGallery({
  images,
  title,
}: {
  images: Array<string | GalleryImage>;
  title: string;
}) {
  const { t } = useTranslation();
  const normalized = useMemo<GalleryImage[]>(() => {
    return (images ?? [])
      .map((img) =>
        typeof img === 'string' ? { src: img, alt: title } : img
      )
      .filter((x) => !!x?.src);
  }, [images, title]);

  const [activeIndex, setActiveIndex] = useState(0);

  if (!normalized.length) return null;

  const active = normalized[Math.min(activeIndex, normalized.length - 1)];

  return (
    <div className="space-y-4">
      {/* Main image */}
      <div className="relative aspect-video rounded-2xl overflow-hidden border border-border/50 bg-black">
        <img
          src={active.src}
          alt={active.alt || title}
          className="w-full h-full object-contain"
          loading="eager"
          decoding="async"
        />
      </div>

      {/* Thumbnails */}
      <div className="flex gap-3 overflow-x-auto pb-1">
        {normalized.map((img, idx) => {
          const isActive = idx === activeIndex;

          return (
            <button
              key={`${img.src}-${idx}`}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={cn(
                'relative flex-shrink-0 rounded-xl overflow-hidden border transition-all',
                'w-24 h-16 sm:w-28 sm:h-20',
                isActive
                  ? 'border-primary ring-2 ring-primary/30'
                  : 'border-border/50 hover:border-primary/40'
              )}
              aria-label={t('projectGallery.selectImage', { index: idx + 1 })}
            >
              <img
                src={img.src}
                alt={img.alt || t('projectGallery.thumbnailAlt', { title, index: idx + 1 })}
                className="w-full h-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
