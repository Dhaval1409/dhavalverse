import { useEffect, useState } from 'react';
import { ImageOff } from 'lucide-react';

interface ResilientImageProps {
  src?: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
}

export function ResilientImage({ src, alt, fallbackTitle, className = '' }: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (!src || failed) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#EEF2FF] via-[#FAF9F6] to-[#E0E7FF] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="bg-studio-dots absolute inset-0 opacity-80" aria-hidden="true" />
        <div className="relative z-10 flex flex-col items-center gap-2">
          <ImageOff className="h-6 w-6 text-[#2348D6]" aria-hidden="true" />
          <span className="font-display text-2xl font-bold tracking-tight text-[#141824]">{fallbackTitle}</span>
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      loading="lazy"
    />
  );
}
