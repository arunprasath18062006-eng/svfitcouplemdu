import { useEffect, useState } from 'react';
import { Leaf } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackClassName?: string;
  fallbackLabel?: string;
  loading?: 'eager' | 'lazy';
  decoding?: 'sync' | 'async' | 'auto';
  decorative?: boolean;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackClassName = '',
  fallbackLabel,
  loading = 'lazy',
  decoding = 'async',
  decorative = false,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  // Reset error state whenever the source URL changes
  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed) {
    if (decorative) {
      return (
        <div
          aria-hidden="true"
          className={`bg-gradient-to-br from-emerald-deep via-obsidian to-emerald-medium ${fallbackClassName || className}`}
        />
      );
    }

    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-emerald-deep via-obsidian-card to-emerald-medium text-champagne-soft p-4 text-center ${fallbackClassName || className}`}
      >
        <Leaf className="w-8 h-8 text-champagne shrink-0" aria-hidden="true" />
        {fallbackLabel && (
          <span className="font-headline text-sm font-bold tracking-wide text-champagne-soft break-words">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={decorative ? '' : alt}
      aria-hidden={decorative ? true : undefined}
      loading={loading}
      decoding={decoding}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
