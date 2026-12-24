import React from 'react';
import { useSite } from '../context/SiteContext';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
  size?: 'header' | 'footer' | 'login' | 'compact';
  framed?: boolean;
}

/**
 * Always renders the exact original unaltered Yugantar Technologies logo
 * (Navy #032249 + Azure #0679CE + Orange #F29619).
 * When placed on dark surfaces, pass `framed` so it sits on a clean crisp white badge.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  compact = false,
  size,
  framed = false,
}) => {
  const { data } = useSite();
  const brand = data?.settings?.brand;
  const effectiveSize = size || (compact ? 'compact' : 'header');

  // Always use the exact original unaltered logo colors (transparent PNG with zero recoloring)
  const logoSrc = brand?.logoUrl || '/images/yugantar-logo-dark.png';

  const sizeClass =
    effectiveSize === 'footer'
      ? 'h-12 sm:h-14 md:h-16 w-auto'
      : effectiveSize === 'login'
      ? 'h-16 sm:h-20 w-auto'
      : effectiveSize === 'compact'
      ? 'h-9 w-auto'
      : 'h-10 sm:h-11 md:h-[52px] w-auto';

  const img = (
    <img
      src={logoSrc}
      alt={brand?.companyName || 'Yugantar Technologies'}
      decoding="async"
      className={`${sizeClass} object-contain select-none`}
    />
  );

  if (framed) {
    return (
      <span className="inline-flex items-center justify-center rounded-xl bg-white px-4 py-2.5 shadow-[0_8px_28px_rgba(0,0,0,0.28)]">
        {img}
      </span>
    );
  }

  return img;
};
