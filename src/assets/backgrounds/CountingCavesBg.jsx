function CountingCavesBg({ className = '', ...props }) {
  return (
    <svg
      viewBox="0 0 1200 675"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid slice"
      className={`absolute inset-0 w-full h-full ${className}`}
      {...props}
    >
      <defs>
        {/* Cave background gradient */}
        <linearGradient id="cave-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2d1b4e" />
          <stop offset="50%" stopColor="#3d2b5a" />
          <stop offset="100%" stopColor="#5a4530" />
        </linearGradient>
        {/* Glow for crystals */}
        <radialGradient id="crystal-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#b388ff" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#b388ff" stopOpacity="0" />
        </radialGradient>
        {/* Lava glow at bottom */}
        <linearGradient id="lava-glow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5a4530" stopOpacity="0" />
          <stop offset="60%" stopColor="#8b4513" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#ff6b35" stopOpacity="0.4" />
        </linearGradient>
      </defs>

      {/* Background */}
      <rect width="1200" height="675" fill="url(#cave-bg)" />

      {/* Lava glow at bottom */}
      <rect x="0" y="400" width="1200" height="275" fill="url(#lava-glow)" />

      {/* Cave ceiling stalactites */}
      <path d="M0 0 L0 80 Q60 120 120 70 Q180 30 240 90 Q300 130 360 60 Q420 20 480 100 Q540 140 600 50 Q660 10 720 80 Q780 120 840 55 Q900 20 960 90 Q1020 130 1080 60 Q1140 20 1200 80 L1200 0 Z" fill="#1a0e33" />

      {/* Floor stalactites (stalagmites) */}
      <path d="M0 675 L0 580 Q80 540 160 590 Q240 620 320 560 Q400 530 480 580 Q560 610 640 550 Q720 520 800 570 Q880 610 960 560 Q1040 530 1120 580 Q1160 600 1200 570 L1200 675 Z" fill="#3d2520" />

      {/* Rock formations - far back */}
      <path d="M100 675 L120 450 Q140 420 160 450 L180 675 Z" fill="#4a3828" opacity="0.6" />
      <path d="M900 675 L930 480 Q950 450 970 480 L1000 675 Z" fill="#4a3828" opacity="0.6" />

      {/* Crystals on walls */}
      <circle cx="200" cy="150" r="40" fill="url(#crystal-glow)" />
      <polygon points="200,100 190,140 210,140" fill="#ce93d8" opacity="0.8" />
      <polygon points="210,110 200,145 220,145" fill="#ab47bc" opacity="0.8" />

      <circle cx="850" cy="120" r="35" fill="url(#crystal-glow)" />
      <polygon points="850,80 840,118 860,118" fill="#ce93d8" opacity="0.8" />
      <polygon points="860,90 850,122 870,122" fill="#ab47bc" opacity="0.8" />

      <circle cx="500" cy="80" r="30" fill="url(#crystal-glow)" />
      <polygon points="500,50 492,82 508,82" fill="#ce93d8" opacity="0.8" />

      {/* Small glowing spots */}
      <circle cx="350" cy="200" r="3" fill="#f9d74c" opacity="0.6" className="animate-twinkle" />
      <circle cx="700" cy="180" r="2.5" fill="#f9d74c" opacity="0.6" className="animate-twinkle" />
      <circle cx="150" cy="300" r="2" fill="#f9d74c" opacity="0.5" className="animate-twinkle" />
      <circle cx="1050" cy="250" r="3" fill="#f9d74c" opacity="0.6" className="animate-twinkle" />
      <circle cx="600" cy="160" r="2" fill="#b388ff" opacity="0.5" className="animate-twinkle" />
    </svg>
  )
}

export default CountingCavesBg
