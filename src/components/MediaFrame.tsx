import { useState } from 'react';
import type { MediaAsset } from '../config/media';

interface MediaFrameProps {
  asset: MediaAsset;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}

/**
 * Resilient media renderer supporting high-resolution photography or muted loop video,
 * with a CSS gradient fallback so no broken image frame ever appears.
 */
export function MediaFrame({
  asset,
  className = '',
  imgClassName = '',
  priority = false,
}: MediaFrameProps) {
  const [hasError, setHasError] = useState(false);

  const hasPositionClass = /\b(absolute|fixed|sticky)\b/.test(className);

  return (
    <div
      className={`${hasPositionClass ? '' : 'relative'} overflow-hidden bg-gradient-to-br ${asset.fallbackGradient} ${className}`}
    >
      {asset.videoSrc && !hasError ? (
        <video
          src={asset.videoSrc}
          poster={asset.imageSrc}
          autoPlay
          muted
          loop
          playsInline
          onError={() => setHasError(true)}
          className={`h-full w-full object-cover ${imgClassName}`}
          style={{ objectPosition: asset.objectPosition ?? 'center' }}
        />
      ) : !hasError ? (
        <img
          src={asset.imageSrc}
          alt={asset.alt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          onError={() => setHasError(true)}
          className={`h-full w-full object-cover ${imgClassName}`}
          style={{ objectPosition: asset.objectPosition ?? 'center' }}
        />
      ) : (
        <div
          aria-label={asset.alt}
          className="flex h-full w-full items-end p-8 text-white/75"
        >
          <span className="text-xs font-medium tracking-wide">{asset.alt}</span>
        </div>
      )}
    </div>
  );
}
