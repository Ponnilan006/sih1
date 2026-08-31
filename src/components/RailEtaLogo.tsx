import React from 'react';

interface RailEtaLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showSubtitle?: boolean;
  className?: string;
  isDarkTheme?: boolean;
}

export const RailEtaLogo: React.FC<RailEtaLogoProps> = ({
  size = 'md',
  showSubtitle = true,
  className = '',
  isDarkTheme = true,
}) => {
  const dimensions = {
    sm: { icon: 'w-8 h-8', text: 'text-sm', sub: 'text-[9px]' },
    md: { icon: 'w-10 h-10', text: 'text-lg', sub: 'text-[10px]' },
    lg: { icon: 'w-12 h-12', text: 'text-xl', sub: 'text-xs' },
    xl: { icon: 'w-16 h-16', text: 'text-2xl', sub: 'text-sm' },
  }[size];

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Official Indian Railways Vande Bharat Emblem SVG */}
      <div className={`relative flex items-center justify-center filter drop-shadow-md ${dimensions.icon}`}>
        <svg
          viewBox="0 0 200 200"
          className="w-full h-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Outer Dark Navy Circle Ring */}
          <circle cx="100" cy="100" r="92" stroke="#0B1F3A" strokeWidth="12" />

          {/* Saffron Flag Arch Arc */}
          <path
            d="M 25 90 A 82 82 0 0 1 175 90"
            stroke="#FF9933"
            strokeWidth="10"
            strokeLinecap="round"
            fill="none"
          />

          {/* Green Flag Arch Arc */}
          <path
            d="M 60 168 A 82 82 0 0 0 178 120"
            stroke="#138808"
            strokeWidth="10"
            strokeLinecap="round"
            fill="none"
          />

          {/* Railway Tracks */}
          <path d="M 30 155 L 75 125" stroke="#0B1F3A" strokeWidth="6" strokeLinecap="round" />
          <path d="M 50 170 L 95 140" stroke="#0B1F3A" strokeWidth="6" strokeLinecap="round" />
          <line x1="42" y1="162" x2="58" y2="135" stroke="#0B1F3A" strokeWidth="5" />
          <line x1="62" y1="150" x2="78" y2="123" stroke="#0B1F3A" strokeWidth="5" />

          {/* Vande Bharat Aerodynamic Train Shell */}
          <path
            d="M 35 128 C 45 80, 80 50, 120 50 L 175 80 C 182 88, 180 98, 172 102 L 105 138 C 75 145, 45 145, 35 128 Z"
            fill="url(#vande-train-body)"
            stroke="#0B1F3A"
            strokeWidth="3"
          />

          {/* Blue Stripe Accents */}
          <path
            d="M 45 120 C 65 110, 95 105, 170 86"
            stroke="#1E3A8A"
            strokeWidth="8"
            fill="none"
          />

          {/* Aerodynamic Windshield */}
          <path
            d="M 48 100 C 58 75, 82 62, 110 60 C 115 60, 118 64, 114 70 C 95 78, 70 88, 55 106 C 50 110, 46 108, 48 100 Z"
            fill="#0F172A"
            stroke="#38BDF8"
            strokeWidth="2"
          />

          {/* IR Emblem Badge on Train Nose */}
          <circle cx="58" cy="116" r="10" fill="#FFFFFF" stroke="#0B1F3A" strokeWidth="2" />
          <text
            x="58"
            y="120"
            fontSize="10"
            fontWeight="bold"
            fill="#0B1F3A"
            textAnchor="middle"
            fontFamily="sans-serif"
          >
            IR
          </text>

          {/* Overhead Pantograph Line */}
          <path d="M 135 48 L 155 30 L 175 30" stroke="#0B1F3A" strokeWidth="3" fill="none" />
          <line x1="125" y1="22" x2="185" y2="22" stroke="#0B1F3A" strokeWidth="2" />

          <defs>
            <linearGradient id="vande-train-body" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="70%" stopColor="#F1F5F9" />
              <stop offset="100%" stopColor="#CBD5E1" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Brand Title & Tagline */}
      <div className="flex flex-col">
        <div className="flex items-center gap-1.5">
          <span className="font-black tracking-wider text-white font-['Plus_Jakarta_Sans',sans-serif] leading-none text-lg">
            RAIL ETA
          </span>
        </div>
        {showSubtitle && (
          <div className="flex flex-col text-[9px] font-bold tracking-tight text-blue-300 opacity-90 leading-tight mt-0.5">
            <span>INDIAN RAILWAYS</span>
            <span className="text-[8px] tracking-widest text-slate-400 font-mono">— CONNECTING INDIA —</span>
          </div>
        )}
      </div>
    </div>
  );
};
