function Leaf({ className = '', ...props }) {
  return (
    <svg
      viewBox="0 0 60 70"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      {/* Shadow */}
      <ellipse cx="30" cy="66" rx="14" ry="3" fill="#00000015" />
      {/* Stem */}
      <path
        d="M30 62 Q28 50 30 35"
        fill="none"
        stroke="#5a4530"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* Leaf shape */}
      <path
        d="M30 8 Q8 25 14 42 Q18 52 30 55 Q42 52 46 42 Q52 25 30 8"
        fill="#4a7c59"
        stroke="#2d5a3a"
        strokeWidth="1.5"
      />
      {/* Center vein */}
      <path
        d="M30 12 L30 50"
        fill="none"
        stroke="#2d5a3a"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Side veins */}
      <path d="M30 20 L20 28" fill="none" stroke="#2d5a3a" strokeWidth="1" strokeLinecap="round" />
      <path d="M30 20 L40 28" fill="none" stroke="#2d5a3a" strokeWidth="1" strokeLinecap="round" />
      <path d="M30 30 L18 38" fill="none" stroke="#2d5a3a" strokeWidth="1" strokeLinecap="round" />
      <path d="M30 30 L42 38" fill="none" stroke="#2d5a3a" strokeWidth="1" strokeLinecap="round" />
      <path d="M30 40 L22 46" fill="none" stroke="#2d5a3a" strokeWidth="1" strokeLinecap="round" />
      <path d="M30 40 L38 46" fill="none" stroke="#2d5a3a" strokeWidth="1" strokeLinecap="round" />
      {/* Highlight */}
      <path
        d="M25 14 Q18 28 20 36"
        fill="none"
        stroke="#6db37e"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.5"
      />
    </svg>
  )
}

export default Leaf
