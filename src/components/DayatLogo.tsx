import React from 'react';

interface DayatLogoProps {
  className?: string;
  variant?: 'yellow' | 'black' | 'white';
}

export default function DayatLogo({ className = 'h-10', variant = 'yellow' }: DayatLogoProps) {
  const mainColor = variant === 'black' ? '#000000' : variant === 'white' ? '#FFFFFF' : '#FFD700';
  const textColor = variant === 'black' ? '#000000' : variant === 'white' ? '#FFFFFF' : '#FFD700';

  return (
    <div className={`inline-flex items-center ${className}`}>
      <svg
        viewBox="0 0 600 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-auto drop-shadow-md"
      >
        <g transform="skewX(-16)">
          {/* Outer Electric Racing Frame Contour */}
          <path
            d="M 90,12 L 205,12 L 215,22 L 325,22 L 335,12 L 585,12 L 520,95 L 435,95 L 530,100 L 435,152 L 180,152 L 205,135 L 55,135 L 85,102 L 15,102 Z"
            fill="none"
            stroke={mainColor}
            strokeWidth="10"
            strokeLinejoin="miter"
            strokeMiterlimit="5"
          />

          {/* DAYAT - D */}
          <path
            d="M 95,30 L 140,30 C 175,30 180,55 160,82 C 145,98 125,98 90,98 L 72,98 Z M 115,48 L 110,80 L 132,80 C 148,80 152,65 142,50 C 138,48 128,48 115,48 Z"
            fill={textColor}
          />

          {/* DAYAT - A */}
          <path
            d="M 195,30 L 228,30 L 245,98 L 218,98 L 214,82 L 182,82 L 178,98 L 152,98 Z M 186,66 L 210,66 L 200,46 Z"
            fill={textColor}
          />

          {/* DAYAT - Y */}
          <path
            d="M 252,30 L 278,30 L 285,58 L 305,30 L 332,30 L 290,70 L 274,98 L 248,98 L 264,70 Z"
            fill={textColor}
          />

          {/* DAYAT - A */}
          <path
            d="M 335,30 L 368,30 L 385,98 L 358,98 L 354,82 L 322,82 L 318,98 L 292,98 Z M 326,66 L 350,66 L 340,46 Z"
            fill={textColor}
          />

          {/* DAYAT - T */}
          <path
            d="M 382,30 L 468,30 L 458,48 L 435,48 L 410,98 L 384,98 L 409,48 L 386,48 Z"
            fill={textColor}
          />

          {/* SPEED STREAKS (3 Horizontal Motion Trails on the left of RACING) */}
          <path d="M 50,122 L 200,122 L 195,128 L 58,128 Z" fill={mainColor} />
          <path d="M 90,134 L 190,134 L 186,140 L 102,140 Z" fill={mainColor} />
          <path d="M 52,146 L 175,146 L 172,150 L 72,150 Z" fill={mainColor} />

          {/* RACING Text */}
          {/* R */}
          <path d="M 210,110 L 236,110 C 248,110 252,118 246,126 C 242,132 235,134 226,134 L 240,152 L 224,152 L 212,136 L 205,136 L 197,152 L 182,152 Z M 212,118 L 208,128 L 222,128 C 228,128 230,123 226,118 Z" fill={textColor} />
          
          {/* A */}
          <path d="M 248,110 L 264,110 L 273,152 L 259,152 L 257,142 L 242,142 L 240,152 L 226,152 Z M 244,133 L 255,133 L 250,120 Z" fill={textColor} />

          {/* C */}
          <path d="M 296,114 L 282,114 C 268,114 262,126 256,138 C 250,150 258,152 272,152 L 298,152 L 302,142 L 275,142 C 268,142 266,138 269,132 C 272,126 278,124 286,124 L 300,124 Z" fill={textColor} />

          {/* I */}
          <path d="M 300,110 L 314,110 L 293,152 L 279,152 Z" fill={textColor} />

          {/* N */}
          <path d="M 314,110 L 328,110 L 333,136 L 340,110 L 354,110 L 333,152 L 319,152 L 315,126 L 308,152 L 299,152 Z" fill={textColor} />

          {/* G */}
          <path d="M 376,114 L 362,114 C 348,114 342,126 336,138 C 330,150 338,152 352,152 L 372,152 L 378,132 L 358,132 L 355,140 L 364,140 C 361,142 356,142 350,142 C 344,142 342,138 345,132 C 348,126 354,124 362,124 L 372,124 Z" fill={textColor} />
        </g>
      </svg>
    </div>
  );
}
