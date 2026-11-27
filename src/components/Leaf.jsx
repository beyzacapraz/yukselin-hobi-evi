// Instagram görsellerindeki suluboya yapraklara benzeyen dekoratif yaprak
export default function Leaf({ color = 'var(--olive-soft)', size = 60, rotate = 0, className = '', style }) {
  return (
    <svg
      className={`leaf ${className}`}
      width={size}
      height={size}
      viewBox="0 0 60 60"
      aria-hidden="true"
      style={{ '--r': `${rotate}deg`, ...style }}
    >
      <path d="M8 52C6 30 22 8 52 6c2 26-16 46-44 46Z" fill={color} opacity=".75" />
      <path d="M10 50C22 38 34 24 48 10" stroke="rgba(63,52,40,.35)" strokeWidth="1.4" fill="none" strokeLinecap="round" />
    </svg>
  )
}
