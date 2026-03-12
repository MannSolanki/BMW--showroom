import React from 'react';

interface CarSilhouetteProps {
  color?: string;
  className?: string;
  width?: number | string;
  height?: number | string;
  style?: React.CSSProperties;
  'aria-hidden'?: boolean;
}

export const CarSilhouette: React.FC<CarSilhouetteProps> = ({
  color = 'currentColor',
  className,
  width = '100%',
  height = 'auto',
  style,
  'aria-hidden': ariaHidden = true,
}) => (
  <svg
    viewBox="0 0 400 160"
    xmlns="http://www.w3.org/2000/svg"
    width={width}
    height={height}
    className={className}
    style={style}
    aria-hidden={ariaHidden}
    role="img"
  >
    <path
      d="M30 112 L48 112 L48 92 L82 65 L160 48 L245 42 L318 48 L355 70 L372 88 L376 100 L376 112 L360 112 Q352 132 334 132 Q316 132 308 112 L108 112 Q100 132 82 132 Q64 132 56 112 Z"
      fill={color}
    />
    <path
      d="M90 70 L100 44 L245 37 L310 44 L340 70"
      fill="none"
      stroke={color}
      strokeWidth="2"
      opacity="0.5"
    />
    {/* Wheels */}
    <circle cx="82" cy="120" r="18" fill="none" stroke={color} strokeWidth="3" opacity="0.6" />
    <circle cx="334" cy="120" r="18" fill="none" stroke={color} strokeWidth="3" opacity="0.6" />
    <circle cx="82" cy="120" r="8" fill={color} opacity="0.4" />
    <circle cx="334" cy="120" r="8" fill={color} opacity="0.4" />
    {/* Windows */}
    <path
      d="M108 66 L120 46 L220 40 L290 46 L308 66Z"
      fill={color}
      opacity="0.15"
    />
    {/* Headlight */}
    <ellipse cx="366" cy="95" rx="10" ry="6" fill={color} opacity="0.7" />
    {/* Taillight */}
    <ellipse cx="42" cy="98" rx="8" ry="5" fill={color} opacity="0.5" />
  </svg>
);
