function Egg({ className = '', ...props }) {
  return (
    <svg
      viewBox="0 0 50 70"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      {/* Shadow */}
      <ellipse cx="25" cy="66" rx="14" ry="3" fill="#00000012" />
      {/* Egg body — true egg shape: narrower at top, wider at bottom */}
      <path
        d="M25 4 C14 4 6 22 6 40 C6 56 14 64 25 64 C36 64 44 56 44 40 C44 22 36 4 25 4Z"
        fill="#FFF8E7"
        stroke="#D4B896"
        strokeWidth="1.5"
      />
      {/* Inner glow for depth */}
      <path
        d="M25 8 C16 8 10 24 10 40 C10 54 16 60 25 60 C34 60 40 54 40 40 C40 24 34 8 25 8Z"
        fill="#FFFDF5"
        opacity="0.5"
      />
      {/* Speckle pattern */}
      <circle cx="18" cy="28" r="1.5" fill="#D4B896" opacity="0.5" />
      <circle cx="32" cy="24" r="1.2" fill="#D4B896" opacity="0.4" />
      <circle cx="22" cy="44" r="1.8" fill="#D4B896" opacity="0.45" />
      <circle cx="30" cy="50" r="1.3" fill="#D4B896" opacity="0.35" />
      <circle cx="16" cy="38" r="1" fill="#D4B896" opacity="0.3" />
      <circle cx="34" cy="36" r="1.4" fill="#D4B896" opacity="0.4" />
      {/* Crack lines */}
      <path
        d="M18 34 L22 30 L20 26 L25 24"
        fill="none"
        stroke="#C4A87A"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.6"
      />
      <path
        d="M22 30 L26 32"
        fill="none"
        stroke="#C4A87A"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.6"
      />
      {/* Highlight shine — top left */}
      <ellipse
        cx="18"
        cy="20"
        rx="5"
        ry="9"
        fill="white"
        opacity="0.45"
        transform="rotate(-20 18 20)"
      />
      {/* Small secondary highlight */}
      <ellipse
        cx="15"
        cy="32"
        rx="2"
        ry="4"
        fill="white"
        opacity="0.2"
        transform="rotate(-15 15 32)"
      />
    </svg>
  )
}

export default Egg
