import React from 'react';

interface BrandLogoProps {
  /** Use 'light' on dark backgrounds (original white + cyan), 'dark' on light backgrounds, or 'auto' to follow dark mode. */
  variant?: 'light' | 'dark' | 'auto';
  /** Height class for the tightly cropped wordmark container (width scales automatically via aspect ratio). */
  heightClass?: string;
  alt?: string;
}

/**
 * Displays the uploaded logo asset (/assets/aistudio/v2-color_1_f38dd61b.png)
 * tightly cropped around its visible wordmark bounds (1526x228 inside 1920x1080)
 * so it renders crisply without transparent padding.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'light',
  heightClass = 'h-7 sm:h-8',
  alt = 'Zion Logic Global Systems',
}) => {
  const filterClass =
    variant === 'dark'
      ? 'invert hue-rotate-[195deg] saturate-150 brightness-95'
      : variant === 'auto'
        ? 'invert hue-rotate-[195deg] saturate-150 brightness-95 dark:filter-none'
        : '';

  return (
    <span className={`relative inline-block overflow-hidden aspect-[1526/228] shrink-0 ${heightClass}`}>
      <img
        src="/assets/aistudio/v2-color_1_f38dd61b.png"
        alt={alt}
        referrerPolicy="no-referrer"
        className={`absolute max-w-none w-[125.82%] h-[473.68%] -left-[16.84%] -top-[189.04%] select-none pointer-events-none transition-[filter] duration-300 ${filterClass}`}
      />
    </span>
  );
};
