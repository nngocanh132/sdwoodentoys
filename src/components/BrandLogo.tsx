import React from 'react';

interface BrandLogoProps {
  variant?: 'dark' | 'light';
  showLabel?: boolean;
  className?: string;
}

/**
 * Original minimalist demonstration logo for SD Wooden Toys.
 * Built from two stacked natural wooden-block shapes suggesting playful structure & balance.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'dark',
  showLabel = true,
  className = '',
}) => {
  const isLight = variant === 'light';
  const primaryFill = isLight ? '#F5EBDD' : '#496B4A';
  const accentFill = '#C89B6D';
  const secondaryFill = isLight ? '#A8B99B' : '#A8B99B';
  const textClass = isLight ? 'text-[#F5EBDD]' : 'text-[#343B32]';

  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="32"
        height="32"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Base wooden block */}
        <rect x="4" y="19" width="28" height="13" rx="3.5" fill={primaryFill} />
        {/* Arch accent */}
        <path
          d="M8 17C8 10.9249 12.9249 6 19 6H20C25.5228 6 30 10.4772 30 16V17H23V16C23 13.7909 21.2091 12 19 12C16.7909 12 15 13.7909 15 16V17H8Z"
          fill={secondaryFill}
        />
        {/* Wooden peg ball */}
        <circle cx="9.5" cy="9.5" r="3.5" fill={accentFill} />
      </svg>
      {showLabel && (
        <span
          className={`font-[var(--font-heading)] text-[19px] font-extrabold tracking-tight leading-none ${textClass}`}
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          SD Wooden Toys
        </span>
      )}
    </span>
  );
};
