function StarIcon({ filled = true, className = '', ...props }) {
  return (
    <svg
      viewBox="0 0 32 32"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      <path
        d="M16 2 L19.8 11.2 L30 12.4 L22.4 19.2 L24.8 30 L16 24.8 L7.2 30 L9.6 19.2 L2 12.4 L12.2 11.2 Z"
        fill={filled ? '#f9d74c' : 'none'}
        stroke={filled ? '#e6c020' : '#bdbdbd'}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {filled && (
        <path
          d="M14 9 L15 12 L12 11"
          fill="white"
          opacity="0.4"
        />
      )}
    </svg>
  )
}

export default StarIcon
