import { useEffect, useState } from 'react';
import { ImageOff } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
}

export function SafeImage({ src, alt, className = '', loading = 'lazy', fetchPriority }: SafeImageProps) {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [src]);
  if (failed) {
    return (
      <div className={`image-fallback ${className}`} role="img" aria-label={`${alt}. Image unavailable.`}>
        <ImageOff aria-hidden="true" size={24} />
        <span>Image pending</span>
      </div>
    );
  }
  return (
    <img
      className={className}
      src={src}
      alt={alt}
      loading={loading}
      {...(fetchPriority ? { fetchpriority: fetchPriority } : {})}
      onError={() => setFailed(true)}
    />
  );
}
