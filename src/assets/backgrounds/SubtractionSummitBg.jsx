function SubtractionSummitBg({ className = '', ...props }) {
  return (
    <svg
      viewBox="0 0 1200 675"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid slice"
      className={`absolute inset-0 w-full h-full ${className}`}
      {...props}
    >
      <defs>
        {/* Sky gradient */}
        <linearGradient id="summit-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1a3a5c" />
          <stop offset="40%" stopColor="#4a8ab8" />
          <stop offset="100%" stopColor="#87ceeb" />
        </linearGradient>
        {/* Snow shimmer */}
        <linearGradient id="snow-shine" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="white" />
          <stop offset="100%" stopColor="#e0e8f0" />
        </linearGradient>
      </defs>

      {/* Sky */}
      <rect width="1200" height="675" fill="url(#summit-sky)" />

      {/* Stars in upper sky */}
      <circle cx="100" cy="50" r="2" fill="white" opacity="0.6" className="animate-twinkle" />
      <circle cx="300" cy="30" r="1.5" fill="white" opacity="0.5" className="animate-twinkle" />
      <circle cx="500" cy="60" r="2" fill="white" opacity="0.6" className="animate-twinkle" />
      <circle cx="800" cy="40" r="1.5" fill="white" opacity="0.5" className="animate-twinkle" />
      <circle cx="1000" cy="55" r="2" fill="white" opacity="0.6" className="animate-twinkle" />
      <circle cx="1150" cy="25" r="1.5" fill="white" opacity="0.5" className="animate-twinkle" />

      {/* Far mountains */}
      <path d="M0 450 L150 220 L300 380 L450 180 L600 350 L750 200 L900 380 L1050 240 L1200 400 L1200 675 L0 675 Z" fill="#6a8caa" opacity="0.5" />
      {/* Far mountain snow caps */}
      <path d="M150 220 L120 280 L180 280 Z" fill="white" opacity="0.4" />
      <path d="M450 180 L415 250 L485 250 Z" fill="white" opacity="0.4" />
      <path d="M750 200 L715 270 L785 270 Z" fill="white" opacity="0.4" />
      <path d="M1050 240 L1015 310 L1085 310 Z" fill="white" opacity="0.4" />

      {/* Main mountains */}
      <path d="M-50 675 L200 150 L450 500 Z" fill="#5a7a9a" />
      <path d="M350 675 L600 120 L850 550 Z" fill="#4a6a8a" />
      <path d="M700 675 L1000 180 L1250 675 Z" fill="#5a7a9a" />

      {/* Snow caps on main mountains */}
      <path d="M200 150 L155 260 L245 260 Z" fill="url(#snow-shine)" />
      <path d="M600 120 L545 260 L655 260 Z" fill="url(#snow-shine)" />
      <path d="M1000 180 L945 300 L1055 300 Z" fill="url(#snow-shine)" />

      {/* Snow-covered ground */}
      <path d="M0 550 Q200 530 400 550 Q600 535 800 550 Q1000 530 1200 545 L1200 675 L0 675 Z" fill="white" />
      <path d="M0 560 Q200 545 400 560 Q600 548 800 560 Q1000 545 1200 555 L1200 675 L0 675 Z" fill="#f0f4f8" />

      {/* Snow drifts/bumps */}
      <ellipse cx="200" cy="580" rx="60" ry="15" fill="white" />
      <ellipse cx="500" cy="590" rx="50" ry="12" fill="white" />
      <ellipse cx="900" cy="575" rx="70" ry="18" fill="white" />

      {/* Pine trees (small, far) */}
      <polygon points="100,480 90,530 110,530" fill="#2d5a3a" opacity="0.6" />
      <polygon points="100,495 85,535 115,535" fill="#2d5a3a" opacity="0.6" />
      <rect x="97" y="530" width="6" height="15" fill="#5a4530" opacity="0.6" />

      <polygon points="1100,470 1088,525 1112,525" fill="#2d5a3a" opacity="0.6" />
      <polygon points="1100,488 1083,530 1117,530" fill="#2d5a3a" opacity="0.6" />
      <rect x="1097" y="525" width="6" height="15" fill="#5a4530" opacity="0.6" />

      {/* Falling snowflakes */}
      <circle cx="150" cy="200" r="3" fill="white" opacity="0.7" className="animate-bounce-gentle" />
      <circle cx="400" cy="300" r="2" fill="white" opacity="0.6" className="animate-bounce-gentle" />
      <circle cx="650" cy="250" r="2.5" fill="white" opacity="0.7" className="animate-bounce-gentle" />
      <circle cx="900" cy="180" r="3" fill="white" opacity="0.6" className="animate-bounce-gentle" />
      <circle cx="1100" cy="320" r="2" fill="white" opacity="0.7" className="animate-bounce-gentle" />
    </svg>
  )
}

export default SubtractionSummitBg
