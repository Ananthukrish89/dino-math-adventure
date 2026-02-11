function Nest({ className = '', ...props }) {
  return (
    <svg
      viewBox="0 0 90 60"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      {/* Shadow */}
      <ellipse cx="45" cy="56" rx="36" ry="4" fill="#00000015" />
      {/* Nest base - woven twigs (bottom half-circle) */}
      <ellipse cx="45" cy="42" rx="38" ry="16" fill="#8b6f47" />
      {/* Inner nest hollow */}
      <ellipse cx="45" cy="38" rx="28" ry="10" fill="#5a4530" />
      {/* Soft lining inside */}
      <ellipse cx="45" cy="38" rx="24" ry="7" fill="#c4a87a" />
      {/* Twig details on rim - left side */}
      <path
        d="M8 38 Q12 30 20 32 Q15 28 18 22"
        fill="none"
        stroke="#5a4530"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Twig details on rim - right side */}
      <path
        d="M82 38 Q78 30 70 32 Q75 28 72 22"
        fill="none"
        stroke="#5a4530"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Woven texture lines */}
      <path
        d="M14 44 Q30 38 45 44 Q60 50 76 44"
        fill="none"
        stroke="#5a4530"
        strokeWidth="1.5"
        opacity="0.5"
      />
      <path
        d="M18 48 Q35 42 50 48 Q65 54 72 48"
        fill="none"
        stroke="#5a4530"
        strokeWidth="1.5"
        opacity="0.5"
      />
      {/* Small straw pieces sticking out */}
      <line x1="12" y1="36" x2="6" y2="30" stroke="#c4a87a" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="78" y1="36" x2="84" y2="30" stroke="#c4a87a" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="30" y1="30" x2="28" y2="24" stroke="#c4a87a" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="60" y1="30" x2="62" y2="24" stroke="#c4a87a" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

export default Nest
