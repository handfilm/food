import React, { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTag?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTag = 'MOROK // STUDIO',
  fallbackTitle = 'Visual Frame',
  loading = 'lazy',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#EBE5D8] text-[#1E1A18] border border-[#C6AA88] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <span className="font-condensed text-xs tracking-[0.2em] uppercase text-[#B54A30] font-semibold">
          {fallbackTag}
        </span>
        <span className="mt-2 text-sm font-medium text-[#1E1A18]/80 max-w-xs">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
