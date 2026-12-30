import React, { useEffect, useState } from 'react';
import { RefreshCw } from 'lucide-react';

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
  fallbackTag = 'MOROK · মোড়ক',
  fallbackTitle = 'Visual Frame',
  loading = 'lazy',
}) => {
  const [hasError, setHasError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);
  const [isRetrying, setIsRetrying] = useState(false);

  useEffect(() => {
    setHasError(false);
    setRetryCount(0);
    setIsRetrying(false);
  }, [src]);

  const activeSrc =
    retryCount > 0
      ? `${src}${src.includes('?') ? '&' : '?'}retry=${retryCount}`
      : src;

  const handleRetry = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setIsRetrying(true);
    setHasError(false);
    setRetryCount((prev) => prev + 1);
  };

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#1E1A18] text-[#F4F0E8] border border-[#C6AA88]/35 p-6 text-center gap-3 ${className}`}
        role="group"
        aria-label={alt}
      >
        <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#C6AA88] font-semibold">
          MOROK · মোড়ক{fallbackTag ? ` · ${fallbackTag}` : ''}
        </span>
        <span className="text-sm font-semibold text-[#F4F0E8] max-w-xs leading-snug">
          {fallbackTitle}
        </span>
        <span className="text-xs text-[#F4F0E8]/65">
          Image unavailable · ছবি লোড হয়নি
        </span>
        <button
          type="button"
          onClick={handleRetry}
          className="mt-1 inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2 rounded-full bg-[#0F5A42] hover:bg-[#0B4633] text-white text-xs font-semibold tracking-wide transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6AA88] cursor-pointer"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isRetrying ? 'animate-spin' : ''}`} aria-hidden="true" />
          <span>Retry · আবার চেষ্টা করুন</span>
        </button>
      </div>
    );
  }

  return (
    <img
      src={activeSrc}
      alt={alt}
      loading={loading}
      decoding="async"
      referrerPolicy="no-referrer"
      onLoad={() => setIsRetrying(false)}
      onError={() => {
        setIsRetrying(false);
        setHasError(true);
      }}
      className={className}
    />
  );
};
