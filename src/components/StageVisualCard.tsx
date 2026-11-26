import React, { useState } from 'react';
import { Wine } from 'lucide-react';

interface StageVisualCardProps {
  imageUrl: string;
  imageAlt: string;
  kicker: string;
  title: string;
  caption: string;
}

export const StageVisualCard: React.FC<StageVisualCardProps> = ({
  imageUrl,
  imageAlt,
  kicker,
  title,
  caption,
}) => {
  const [hasError, setHasError] = useState(false);

  return (
    <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-slate-900 aspect-video w-full">
      {!hasError ? (
        <img
          src={imageUrl}
          alt={imageAlt}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className="w-full h-full object-cover"
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-800 via-rose-950 to-slate-900 text-slate-100 p-6 text-center">
          <Wine className="w-10 h-10 text-rose-200 mb-3" aria-hidden="true" />
          <p className="font-display text-lg font-semibold">{title}</p>
        </div>
      )}

      <div
        className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent pointer-events-none"
        aria-hidden="true"
      />

      <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6 text-white">
        <p className="text-xs text-slate-200 font-medium tracking-wide mb-1">
          {kicker}
        </p>
        <h2 className="font-display text-xl sm:text-2xl font-semibold text-white text-balance leading-snug">
          {title}
        </h2>
        <p className="mt-1.5 text-xs sm:text-sm text-slate-200 max-w-xl leading-relaxed">
          {caption}
        </p>
      </div>
    </div>
  );
};
