import React from 'react';

interface DotMatrixArrowProps {
  className?: string;
  activeColor?: string;
  dimColor?: string;
  size?: number;
}

// 5x5 Arrow Bitmask pointing right (→)
const ARROW_GRID = [
  [0, 0, 1, 0, 0],
  [0, 0, 0, 1, 0],
  [1, 1, 1, 1, 1],
  [0, 0, 0, 1, 0],
  [0, 0, 1, 0, 0],
];

export const DotMatrixArrow: React.FC<DotMatrixArrowProps> = ({
  className = '',
  activeColor = 'currentColor',
  dimColor = 'rgba(150, 150, 150, 0.22)',
  size = 15,
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      className={`inline-block shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 ${className}`}
      aria-hidden="true"
    >
      {ARROW_GRID.map((row, rIdx) =>
        row.map((cell, cIdx) => {
          const cx = cIdx * 4 + 2;
          const cy = rIdx * 4 + 2;
          return (
            <circle
              key={`${rIdx}-${cIdx}`}
              cx={cx}
              cy={cy}
              r={cell ? 1.45 : 0.9}
              fill={cell ? activeColor : dimColor}
              style={
                cell
                  ? {
                      transition: 'fill 0.25s ease, transform 0.25s ease',
                      transitionDelay: `${cIdx * 35}ms`,
                    }
                  : undefined
              }
            />
          );
        })
      )}
    </svg>
  );
};
