function Triceratops({ expression = 'happy', className = '', ...props }) {
  const getEyes = () => {
    switch (expression) {
      case 'surprised':
        return (
          <>
            <circle cx="60" cy="42" r="5" fill="white" />
            <circle cx="60" cy="42" r="3" fill="#222" />
            <circle cx="78" cy="42" r="5" fill="white" />
            <circle cx="78" cy="42" r="3" fill="#222" />
          </>
        )
      case 'celebrating':
        return (
          <>
            <path d="M55 42 Q60 36 65 42" stroke="#222" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <path d="M73 42 Q78 36 83 42" stroke="#222" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          </>
        )
      default: // happy
        return (
          <>
            <circle cx="60" cy="42" r="3.5" fill="#222" />
            <circle cx="78" cy="42" r="3.5" fill="#222" />
            <circle cx="61.5" cy="40.5" r="1" fill="white" />
            <circle cx="79.5" cy="40.5" r="1" fill="white" />
          </>
        )
    }
  }

  const getMouth = () => {
    switch (expression) {
      case 'surprised':
        return <ellipse cx="69" cy="55" rx="4" ry="5" fill="#222" />
      case 'celebrating':
        return <path d="M60 52 Q69 62 78 52" stroke="#222" strokeWidth="2" fill="#ff8080" strokeLinecap="round" />
      default:
        return <path d="M62 52 Q69 58 76 52" stroke="#222" strokeWidth="2" fill="none" strokeLinecap="round" />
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
        d="M15 78 Q8 70 12 62 Q16 58 25 64 L30 75"
        fill="#5bb8e8"
        stroke="#3a8ab8"
        strokeWidth="1.5"
      />
      {/* Body */}
      <ellipse cx="50" cy="78" rx="32" ry="22" fill="#5bb8e8" />
      {/* Belly */}
      <ellipse cx="54" cy="84" rx="20" ry="14" fill="#8ed4f0" />
      {/* Frill (behind head) */}
      <ellipse cx="69" cy="28" rx="26" ry="18" fill="#3a8ab8" />
      <ellipse cx="69" cy="28" rx="22" ry="14" fill="#5bb8e8" />
      {/* Frill dots */}
      <circle cx="54" cy="24" r="3" fill="#f9d74c" />
      <circle cx="69" cy="18" r="3" fill="#f9d74c" />
      <circle cx="84" cy="24" r="3" fill="#f9d74c" />
      {/* Head */}
      <ellipse cx="69" cy="46" rx="22" ry="16" fill="#5bb8e8" />
      {/* Beak/snout */}
      <path d="M86 44 Q96 46 94 50 Q92 54 86 52" fill="#3a8ab8" />
      {/* Three horns */}
      <path d="M88 40 L102 32 L90 42" fill="#fef6e4" stroke="#c4a87a" strokeWidth="1" />
      <path d="M62 34 L58 18 L66 34" fill="#fef6e4" stroke="#c4a87a" strokeWidth="1" />
      <path d="M76 34 L80 18 L72 34" fill="#fef6e4" stroke="#c4a87a" strokeWidth="1" />
      {/* Eyes */}
      {getEyes()}
      {/* Mouth */}
      {getMouth()}
      {/* Legs */}
      <rect x="35" y="94" width="12" height="16" rx="5" fill="#5bb8e8" />
      <rect x="58" y="94" width="12" height="16" rx="5" fill="#5bb8e8" />
      {/* Feet */}
      <ellipse cx="41" cy="112" rx="9" ry="5" fill="#5bb8e8" />
      <ellipse cx="64" cy="112" rx="9" ry="5" fill="#5bb8e8" />
      {/* Cheek blush */}
      <ellipse cx="56" cy="52" rx="4" ry="2.5" fill="#f0a0a0" opacity="0.5" />
      {/* Celebrating sparkles */}
      {expression === 'celebrating' && (
        <>
          <circle cx="100" cy="20" r="2" fill="#f9d74c" className="animate-twinkle" />
          <circle cx="42" cy="12" r="1.5" fill="#f9d74c" className="animate-twinkle" />
          <circle cx="108" cy="45" r="1.5" fill="#f9d74c" className="animate-twinkle" />
        </>
      )}
    </svg>
  )
}

export default Triceratops
