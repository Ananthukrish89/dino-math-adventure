function TRex({ expression = 'happy', className = '', ...props }) {
  const getEyes = () => {
    switch (expression) {
      case 'surprised':
        return (
          <>
            <circle cx="62" cy="30" r="5" fill="white" />
            <circle cx="62" cy="30" r="3" fill="#222" />
            <circle cx="78" cy="30" r="5" fill="white" />
            <circle cx="78" cy="30" r="3" fill="#222" />
          </>
        )
      case 'celebrating':
        return (
          <>
            {/* Closed happy eyes (upside-down curves) */}
            <path d="M57 30 Q62 24 67 30" stroke="#222" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <path d="M73 30 Q78 24 83 30" stroke="#222" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          </>
        )
      default: // happy
        return (
          <>
            <circle cx="62" cy="30" r="3.5" fill="#222" />
            <circle cx="78" cy="30" r="3.5" fill="#222" />
            {/* Shine dots */}
            <circle cx="63.5" cy="28.5" r="1" fill="white" />
            <circle cx="79.5" cy="28.5" r="1" fill="white" />
          </>
        )
    }
  }

  const getMouth = () => {
    switch (expression) {
      case 'surprised':
        return <ellipse cx="70" cy="42" rx="4" ry="5" fill="#222" />
      case 'celebrating':
        return (
          <>
            <path d="M60 40 Q70 52 80 40" stroke="#222" strokeWidth="2" fill="#ff8080" strokeLinecap="round" />
          </>
        )
      default: // happy
        return <path d="M62 40 Q70 48 78 40" stroke="#222" strokeWidth="2" fill="none" strokeLinecap="round" />
    }
  }

  return (
    <svg
      viewBox="0 0 120 120"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      {/* Tail */}
      <path
        d="M20 75 Q10 65 15 55 Q20 50 30 58 L35 70"
        fill="#4a7c59"
        stroke="#2d5a3a"
        strokeWidth="1.5"
      />
      {/* Body */}
      <ellipse cx="55" cy="72" rx="30" ry="22" fill="#4a7c59" />
      {/* Belly */}
      <ellipse cx="58" cy="78" rx="18" ry="14" fill="#6db37e" />
      {/* Head */}
      <ellipse cx="70" cy="34" rx="22" ry="18" fill="#4a7c59" />
      {/* Snout bump */}
      <ellipse cx="85" cy="38" rx="10" ry="8" fill="#4a7c59" />
      {/* Nostrils */}
      <circle cx="90" cy="35" r="1.5" fill="#2d5a3a" />
      {/* Eyes */}
      {getEyes()}
      {/* Mouth */}
      {getMouth()}
      {/* Tiny arms */}
      <path
        d="M70 60 Q78 58 80 62 Q82 66 78 67"
        fill="#4a7c59"
        stroke="#2d5a3a"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M66 62 Q74 62 75 66 Q76 70 72 70"
        fill="#4a7c59"
        stroke="#2d5a3a"
        strokeWidth="1"
        strokeLinecap="round"
      />
      {/* Legs */}
      <rect x="40" y="88" width="12" height="18" rx="5" fill="#4a7c59" />
      <rect x="60" y="88" width="12" height="18" rx="5" fill="#4a7c59" />
      {/* Feet */}
      <ellipse cx="46" cy="108" rx="9" ry="5" fill="#4a7c59" />
      <ellipse cx="66" cy="108" rx="9" ry="5" fill="#4a7c59" />
      {/* Spines on back */}
      <path d="M32 55 L36 46 L40 55" fill="#2d5a3a" />
      <path d="M40 52 L45 42 L50 52" fill="#2d5a3a" />
      <path d="M48 51 L53 41 L58 51" fill="#2d5a3a" />
      {/* Cheek blush */}
      <ellipse cx="58" cy="40" rx="4" ry="2.5" fill="#f0a0a0" opacity="0.5" />
      {/* Celebrating sparkles */}
      {expression === 'celebrating' && (
        <>
          <circle cx="95" cy="18" r="2" fill="#f9d74c" className="animate-twinkle" />
          <circle cx="48" cy="14" r="1.5" fill="#f9d74c" className="animate-twinkle" />
          <circle cx="105" cy="35" r="1.5" fill="#f9d74c" className="animate-twinkle" />
        </>
      )}
    </svg>
  )
}

export default TRex
