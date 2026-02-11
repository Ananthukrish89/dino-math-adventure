function LockIcon({ className = '', ...props }) {
  return (
    <svg
      viewBox="0 0 32 32"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      {/* Lock shackle (top arc) */}
      <path
        d="M10 14 L10 10 C10 5 13 2 16 2 C19 2 22 5 22 10 L22 14"
        fill="none"
        stroke="#757575"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* Lock body */}
      <rect
        x="7"
        y="14"
        width="18"
        height="15"
        rx="3"
        fill="#9e9e9e"
        stroke="#757575"
        strokeWidth="1.5"
      />
      {/* Keyhole */}
      <circle cx="16" cy="21" r="2.5" fill="#616161" />
      <rect x="15" y="22" width="2" height="4" rx="1" fill="#616161" />
      {/* Highlight */}
      <path
        d="M10 17 L12 17"
        stroke="white"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.4"
      />
    </svg>
  )
}

export default LockIcon
