function HeartIcon({ filled = true, className = '', ...props }) {
  return (
    <svg
      viewBox="0 0 32 32"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      <path
        d="M16 28 C12 24 2 18 2 10 C2 5 6 2 10 2 C12.5 2 14.8 3.5 16 5.5 C17.2 3.5 19.5 2 22 2 C26 2 30 5 30 10 C30 18 20 24 16 28 Z"
        fill={filled ? '#f0a0a0' : 'none'}
        stroke={filled ? '#e07070' : '#bdbdbd'}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {filled && (
        <path
          d="M10 8 Q12 5 14 8"
          fill="none"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.6"
        />
      )}
    </svg>
  )
}

export default HeartIcon
