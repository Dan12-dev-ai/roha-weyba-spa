import { useState } from 'react';
import type { MediaKey } from '../../lib/data';
import { LQIP } from '../../lib/lqip';

interface SmartImageProps {
  name: MediaKey;
  alt: string;
  className?: string;
  imgClassName?: string;
  /** Hero / above-the-fold images load eagerly with high priority. */
  priority?: boolean;
  sizes?: string;
}

/**
 * Progressive editorial image:
 * 1. A 24px inline WebP (LQIP) fills the frame immediately and is blurred.
 * 2. The real WebP/JPG fades and un-blurs on top once decoded.
 */
export function SmartImage({
  name,
  alt,
  className = '',
  imgClassName = '',
  priority = false,
  sizes = '(max-width: 768px) 100vw, 60vw',
}: SmartImageProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-cover bg-center ${className}`}
      style={{
        backgroundImage: `url(${LQIP[name]})`,
      }}
    >
      <picture>
        <source type="image/webp" srcSet={`/images/${name}.webp`} sizes={sizes} />
        <img
          src={`/images/${name}.jpg`}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          // React 18 passes this through in lowercase form; the cast keeps
          // TypeScript happy while avoiding a dev-mode prop warning.
          {...({ fetchpriority: priority ? 'high' : 'auto' } as Record<string, string>)}
          onLoad={() => setLoaded(true)}
          className={`h-full w-full object-cover transition-[opacity,filter,transform] duration-[1500ms] ease-silk ${
            loaded ? 'opacity-100 blur-0' : 'opacity-0 blur-lg'
          } ${imgClassName}`}
        />
      </picture>
    </div>
  );
}
