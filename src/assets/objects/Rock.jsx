function Rock({ className = '', ...props }) {
  return (
    <svg
      viewBox="0 0 70 60"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      {/* Shadow */}
      <ellipse cx="35" cy="56" rx="26" ry="4" fill="#00000015" />
      {/* Main rock body */}
      <path
        d="M10 48 Q5 38 12 28 Q18 18 28 15 Q38 10 48 14 Q58 18 62 30 Q66 40 60 48 Q50 55 35 54 Q18 55 10 48"
        fill="#9e9e9e"
        stroke="#757575"
        strokeWidth="1.5"
      />
      {/* Rock facets / texture */}
      <path
        d="M18 40 L28 32 L40 38"
        fill="none"
        stroke="#757575"
        strokeWidth="1"
        opacity="0.5"
      />
      <path
        d="M35 28 L48 32 L52 42"
        fill="none"
        stroke="#757575"
        strokeWidth="1"
        opacity="0.5"
      />
      {/* Highlight */}
      <path
        d="M22 24 Q30 18 38 20"
        fill="none"
        stroke="#bdbdbd"
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.6"
      />
      {/* Small detail spots */}
      <circle cx="25" cy="42" r="2" fill="#757575" opacity="0.3" />
      <circle cx="45" cy="38" r="1.5" fill="#757575" opacity="0.3" />
      <circle cx="38" cy="48" r="1.8" fill="#757575" opacity="0.3" />
    </svg>
  )
}

export default Rock
