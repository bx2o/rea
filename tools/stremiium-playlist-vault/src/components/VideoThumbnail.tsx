import { useState } from 'react';
import { Film } from 'lucide-react';

interface VideoThumbnailProps {
  src: string;
  alt: string;
}

export function VideoThumbnail({ src, alt }: VideoThumbnailProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className="w-16 h-9 rounded bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-400 shrink-0"
        aria-label={alt}
      >
        <Film className="h-4 w-4" aria-hidden="true" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setFailed(true)}
      className="w-16 h-9 rounded object-cover bg-slate-100 border border-slate-200 shrink-0"
    />
  );
}
