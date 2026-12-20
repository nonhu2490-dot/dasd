import { useState } from 'react';
import { OFFICIAL_LOGO_LOCAL, OFFICIAL_LOGO_URL } from '../data/defaults';

interface BrandLogoProps {
  src?: string;
  alt?: string;
  className?: string;
  tone?: 'on-light' | 'on-dark';
}

export function BrandLogo({
  src,
  alt = 'Imóvel Ici — Imóvel Aqui',
  className = 'h-12 w-12',
  tone = 'on-light',
}: BrandLogoProps) {
  const initialSrc = src?.trim() || OFFICIAL_LOGO_URL;
  const [currentSrc, setCurrentSrc] = useState(initialSrc);
  const [prevPropSrc, setPrevPropSrc] = useState(initialSrc);

  if (initialSrc !== prevPropSrc) {
    setPrevPropSrc(initialSrc);
    setCurrentSrc(initialSrc);
  }

  const toneClass =
    tone === 'on-dark'
      ? 'rounded-xl bg-white p-1 shadow-md'
      : 'rounded-lg bg-white';

  return (
    <img
      src={currentSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => {
        if (currentSrc !== OFFICIAL_LOGO_LOCAL) {
          setCurrentSrc(OFFICIAL_LOGO_LOCAL);
        }
      }}
      className={`object-contain select-none ${toneClass} ${className}`}
    />
  );
}
