function AdditionJungleBg({ className = '', ...props }) {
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
        <linearGradient id="jungle-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#87ceeb" />
          <stop offset="60%" stopColor="#b8e6b8" />
          <stop offset="100%" stopColor="#4a7c59" />
        </linearGradient>
      </defs>

      {/* Sky */}
      <rect width="1200" height="675" fill="url(#jungle-sky)" />

      {/* Sun */}
      <circle cx="1050" cy="100" r="55" fill="#f9d74c" opacity="0.9" />
      <circle cx="1050" cy="100" r="70" fill="#f9d74c" opacity="0.2" />

      {/* Clouds */}
      <g opacity="0.8">
        <ellipse cx="200" cy="80" rx="60" ry="22" fill="white" />
        <ellipse cx="240" cy="75" rx="45" ry="20" fill="white" />
        <ellipse cx="170" cy="85" rx="40" ry="18" fill="white" />
      </g>
      <g opacity="0.6">
        <ellipse cx="700" cy="60" rx="50" ry="18" fill="white" />
        <ellipse cx="735" cy="55" rx="40" ry="16" fill="white" />
      </g>

      {/* Far mountains/hills */}
      <path d="M0 400 Q150 280 300 350 Q450 280 600 340 Q750 280 900 360 Q1050 300 1200 380 L1200 675 L0 675 Z" fill="#2d5a3a" opacity="0.5" />

      {/* Mid layer trees (far) */}
      <path d="M0 450 Q100 380 200 420 Q300 370 400 430 Q500 380 600 440 Q700 390 800 430 Q900 380 1000 420 Q1100 380 1200 440 L1200 675 L0 675 Z" fill="#2d5a3a" opacity="0.7" />

      {/* Ground */}
      <rect x="0" y="520" width="1200" height="155" fill="#4a7c59" />

      {/* Grass tufts on ground edge */}
      <path d="M0 520 Q20 510 40 520 Q60 508 80 520 Q100 510 120 520 Q140 506 160 520 Q180 510 200 520 Q220 508 240 520 Q260 510 280 520 Q300 506 320 520 Q340 510 360 520 Q380 508 400 520 Q420 510 440 520 Q460 506 480 520 Q500 510 520 520 Q540 508 560 520 Q580 510 600 520 Q620 508 640 520 Q660 510 680 520 Q700 506 720 520 Q740 510 760 520 Q780 508 800 520 Q820 510 840 520 Q860 508 880 520 Q900 510 920 520 Q940 506 960 520 Q980 510 1000 520 Q1020 508 1040 520 Q1060 510 1080 520 Q1100 506 1120 520 Q1140 510 1160 520 Q1180 508 1200 520" fill="none" stroke="#6db37e" strokeWidth="3" />

      {/* Left tall tree */}
      <rect x="70" y="300" width="25" height="220" rx="6" fill="#5a4530" />
      <ellipse cx="82" cy="280" rx="55" ry="50" fill="#2d5a3a" />
      <ellipse cx="82" cy="270" rx="45" ry="40" fill="#4a7c59" />

      {/* Right tall tree */}
      <rect x="1050" y="320" width="25" height="200" rx="6" fill="#5a4530" />
      <ellipse cx="1062" cy="300" rx="50" ry="45" fill="#2d5a3a" />
      <ellipse cx="1062" cy="290" rx="40" ry="35" fill="#4a7c59" />

      {/* Vines */}
      <path d="M60 280 Q50 350 65 420" fill="none" stroke="#2d5a3a" strokeWidth="3" strokeLinecap="round" />
      <path d="M110 270 Q120 340 105 400" fill="none" stroke="#2d5a3a" strokeWidth="3" strokeLinecap="round" />
      <path d="M1040 290 Q1030 360 1045 420" fill="none" stroke="#2d5a3a" strokeWidth="3" strokeLinecap="round" />

      {/* Small flowers on ground */}
      <circle cx="300" cy="540" r="6" fill="#f5923e" opacity="0.8" />
      <circle cx="300" cy="540" r="3" fill="#f9d74c" />
      <circle cx="550" cy="550" r="5" fill="#f0a0a0" opacity="0.8" />
      <circle cx="550" cy="550" r="2.5" fill="#f9d74c" />
      <circle cx="800" cy="535" r="6" fill="#f5923e" opacity="0.8" />
      <circle cx="800" cy="535" r="3" fill="#f9d74c" />
      <circle cx="950" cy="548" r="5" fill="#f0a0a0" opacity="0.8" />
      <circle cx="950" cy="548" r="2.5" fill="#f9d74c" />

      {/* Butterflies/fireflies */}
      <circle cx="400" cy="350" r="3" fill="#f9d74c" opacity="0.7" className="animate-bounce-gentle" />
      <circle cx="750" cy="380" r="2.5" fill="#f9d74c" opacity="0.7" className="animate-bounce-gentle" />
    </svg>
  )
}

export default AdditionJungleBg
