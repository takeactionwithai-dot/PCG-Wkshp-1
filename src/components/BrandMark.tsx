import React from 'react';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'light',
  className = '',
}) => {
  const textColor = variant === 'light' ? 'text-white' : 'text-[#090909]';
  const dotColor = variant === 'light' ? 'text-[#F5D01E]' : 'text-[#090909]';

  return (
    <span
      className={`inline-flex items-baseline font-extrabold tracking-tight select-none whitespace-nowrap shrink-0 text-[18px] md:text-[20px] ${textColor} ${className}`}
      style={{ fontFamily: 'var(--font-display)' }}
    >
      NEESOWAH<span className={dotColor}>.</span>
    </span>
  );
};

export const FlowerBurst: React.FC<{ className?: string }> = ({
  className = 'w-11 h-11',
}) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    {Array.from({ length: 8 }).map((_, idx) => {
      const angle = idx * 45;
      return (
        <ellipse
          key={idx}
          cx="32"
          cy="14"
          rx="5.5"
          ry="13"
          fill="#F5D01E"
          transform={`rotate(${angle} 32 32)`}
        />
      );
    })}
    <circle cx="32" cy="32" r="5" fill="#F5D01E" />
  </svg>
);

export const SparkleMark: React.FC<{ className?: string }> = ({
  className = 'w-6 h-6',
}) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M16 2C16.8 11.2 20.8 15.2 30 16C20.8 16.8 16.8 20.8 16 30C15.2 20.8 11.2 16.8 2 16C11.2 15.2 15.2 11.2 16 2Z"
      fill="#F5D01E"
    />
  </svg>
);
