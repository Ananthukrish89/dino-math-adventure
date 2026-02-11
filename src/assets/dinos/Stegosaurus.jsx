function Stegosaurus({ expression = 'happy', className = '', ...props }) {
  const getEyes = () => {
    switch (expression) {
      case 'surprised':
        return (
          <>
            <circle cx="80" cy="38" r="5" fill="white" />
            <circle cx="80" cy="38" r="3" fill="#222" />
            <circle cx="94" cy="38" r="5" fill="white" />
            <circle cx="94" cy="38" r="3" fill="#222" />
          </>
        )
      case 'celebrating':
        return (
          <>
            <path d="M75 38 Q80 32 85 38" stroke="#222" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <path d="M89 38 Q94 32 99 38" stroke="#222" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          </>
        )
      default: // happy
        return (
          <>
            <circle cx="80" cy="38" r="3.5" fill="#222" />
            <circle cx="94" cy="38" r="3.5" fill="#222" />
            <circle cx="81.5" cy="36.5" r="1" fill="white" />
            <circle cx="95.5" cy="36.5" r="1" fill="white" />
          </>
        )
    }
  }

  const getMouth = () => {
    switch (expression) {
      case 'surprised':
        return <ellipse cx="90" cy="50" rx="3.5" ry="4.5" fill="#222" />
      case 'celebrating':
        return <path d="M80 48 Q88 57 96 48" stroke="#222" strokeWidth="2" fill="#ff8080" strokeLinecap="round" />
      default:
        return <path d="M82 48 Q88 53 94 48" stroke="#222" strokeWidth="2" fill="none" strokeLinecap="round" />
    }
  }

  return (
    <svg
      viewBox="0 0 120 120"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      {/* Tail with spikes */}
      <path
        d="M5 65 Q2 58 8 52 L20 60 L15 70 Z"
        fill="#f5923e"
        stroke="#c46e20"
        strokeWidth="1.5"
      />
      {/* Tail spikes */}
      <path d="M5 52 L2 42 L12 50" fill="#c46e20" />
      <path d="M3 60 L-4 52 L8 58" fill="#c46e20" />
      {/* Body - long and low */}
      <ellipse cx="50" cy="68" rx="38" ry="20" fill="#f5923e" />
      {/* Belly */}
      <ellipse cx="55" cy="75" rx="25" ry="12" fill="#f9c77a" />
      {/* Back plates */}
      <path d="M22 52 L28 36 L34 52" fill="#c46e20" />
      <path d="M32 48 L40 28 L48 48" fill="#c46e20" />
      <path d="M44 46 L52 24 L60 46" fill="#c46e20" />
      <path d="M54 48 L62 30 L70 48" fill="#c46e20" />
      <path d="M64 52 L70 38 L76 52" fill="#c46e20" />
      {/* Neck */}
      <path
        d="M80 60 Q90 50 92 40 Q94 36 88 34 L82 55"
        fill="#f5923e"
        stroke="#c46e20"
        strokeWidth="0"
      />
      {/* Head - small and cute */}
      <ellipse cx="88" cy="38" rx="16" ry="12" fill="#f5923e" />
      {/* Nostril */}
      <circle cx="100" cy="40" r="1.5" fill="#c46e20" />
      {/* Eyes */}
      {getEyes()}
      {/* Mouth */}
      {getMouth()}
      {/* Legs - sturdy */}
      <rect x="30" y="84" width="13" height="18" rx="5" fill="#f5923e" />
      <rect x="58" y="84" width="13" height="18" rx="5" fill="#f5923e" />
      {/* Feet */}
      <ellipse cx="36" cy="104" rx="10" ry="5" fill="#f5923e" />
      <ellipse cx="64" cy="104" rx="10" ry="5" fill="#f5923e" />
      {/* Cheek blush */}
      <ellipse cx="78" cy="46" rx="4" ry="2.5" fill="#f0a0a0" opacity="0.5" />
      {/* Celebrating sparkles */}
      {expression === 'celebrating' && (
        <>
          <circle cx="108" cy="22" r="2" fill="#f9d74c" className="animate-twinkle" />
          <circle cx="40" cy="16" r="1.5" fill="#f9d74c" className="animate-twinkle" />
          <circle cx="112" cy="48" r="1.5" fill="#f9d74c" className="animate-twinkle" />
        </>
      )}
    </svg>
  )
}

export default Stegosaurus
