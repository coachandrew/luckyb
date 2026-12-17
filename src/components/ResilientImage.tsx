import { useEffect, useState } from 'react';
import { Package } from 'lucide-react';
import { resolveMediaUrl } from '../lib/firebase';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ResilientImage({ src, alt, className = '', fallbackTitle }: ResilientImageProps) {
  const [resolvedSrc, setResolvedSrc] = useState<string>(() =>
    src && !src.startsWith('media://') ? src : ''
  );
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setFailed(false);

    if (!src) {
      setResolvedSrc('');
      return;
    }

    if (!src.startsWith('media://')) {
      setResolvedSrc(src);
      return;
    }

    void resolveMediaUrl(src).then((url) => {
      if (cancelled) return;
      if (!url) {
        setFailed(true);
      } else {
        setResolvedSrc(url);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [src]);

  if (!src || failed || !resolvedSrc) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 text-slate-500 p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Package className="w-8 h-8 text-slate-400 mb-2" strokeWidth={1.5} />
        <span className="text-xs font-medium text-slate-600 line-clamp-2 max-w-[200px]">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
