import React from 'react';

interface LogoProps {
  className?: string;
  color?: string;
}

/**
 * Tech Serve Official Logo
 * High-fidelity vector reconstruction of the provided brand asset.
 */
const Logo: React.FC<LogoProps> = ({ className = "h-16", color = "black" }) => {
  return (
    <div className={`flex items-center ${className}`}>
      <svg
        viewBox="0 0 1000 250"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-auto"
        preserveAspectRatio="xMidYMid meet"
      >
        {/* Main Logo Enclosure / Frame */}
        {/* Top Rail and Right Curve */}
        <path
          d="M275 45H850C930 45 975 82 975 125C975 168 930 205 850 205"
          stroke={color}
          strokeWidth="24"
          strokeLinecap="round"
          fill="none"
        />

        {/* Bottom Rail and Left Curve */}
        <path
          d="M30 115C30 160 70 205 150 205H275"
          stroke={color}
          strokeWidth="24"
          fill="none"
        />
        
        {/* Right Bottom Rail Segment (after tagline) */}
        <path
          d="M865 205H920"
          stroke={color}
          strokeWidth="24"
          strokeLinecap="round"
        />

        {/* Left Side Arrow Graphic */}
        {/* Arrow Tail Bars */}
        <path
          d="M10 95H140"
          stroke={color}
          strokeWidth="24"
          strokeLinecap="butt"
        />
        <path
          d="M10 155H140"
          stroke={color}
          strokeWidth="24"
          strokeLinecap="butt"
        />
        
        {/* Arrow Head */}
        <path
          d="M140 55L290 125L140 195V55Z"
          fill={color}
        />

        {/* Frame Connecting Vertical Bar */}
        <path
          d="M130 95V45H275"
          stroke={color}
          strokeWidth="24"
          fill="none"
        />

        {/* Primary Wordmark: TECH SERVE */}
        <text
          x="330"
          y="158"
          fill={color}
          style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 900,
            fontSize: '142px',
            fontStyle: 'italic',
            letterSpacing: '-6px',
            textTransform: 'uppercase'
          }}
        >
          TECH SERVE
        </text>

        {/* Tagline: WE UNDERSTAND WE SERVE */}
        <text
          x="302"
          y="222"
          fill={color}
          style={{
            fontFamily: "'Times New Roman', Times, serif",
            fontWeight: 900,
            fontSize: '46px',
            fontStyle: 'italic',
            textTransform: 'uppercase',
            letterSpacing: '4.8px'
          }}
        >
          WE UNDERSTAND WE SERVE
        </text>
      </svg>
    </div>
  );
};

export default Logo;