import { forwardRef } from 'react'

interface LogoProps {
  className?: string
}

const Logo = forwardRef<SVGSVGElement, LogoProps>(({ className }, ref) => {
  return (
    <svg
      ref={ref}
      className={className}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Background circle */}
      <circle
        cx="50"
        cy="50"
        r="48"
        fill="url(#gradient1)"
        stroke="#FF6A00"
        strokeWidth="2"
      />
      
      {/* Engine valve silhouette */}
      <path
        d="M30 40 L50 20 L70 40 L65 45 L50 30 L35 45 Z"
        fill="#2EC4B6"
        opacity="0.8"
      />
      
      {/* Valve stem */}
      <rect
        x="48"
        y="45"
        width="4"
        height="20"
        fill="#FF6A00"
      />
      
      {/* P letter */}
      <path
        d="M25 25 L25 60 L35 60 L35 45 L45 45 L45 35 L35 35 L35 25 Z"
        fill="white"
        stroke="#FF6A00"
        strokeWidth="1"
      />
      
      {/* R letter */}
      <path
        d="M55 25 L55 60 L65 60 L65 45 L75 45 L75 35 L65 35 L65 30 L75 30 L75 25 Z"
        fill="white"
        stroke="#FF6A00"
        strokeWidth="1"
      />
      
      {/* Performance lines */}
      <g opacity="0.6">
        <line x1="20" y1="70" x2="80" y2="70" stroke="#FF6A00" strokeWidth="2" />
        <line x1="20" y1="75" x2="80" y2="75" stroke="#2EC4B6" strokeWidth="1" />
        <line x1="20" y1="80" x2="80" y2="80" stroke="#FF6A00" strokeWidth="1" />
      </g>
      
      <defs>
        <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0B0E13" />
          <stop offset="50%" stopColor="#262B33" />
          <stop offset="100%" stopColor="#0B0E13" />
        </linearGradient>
      </defs>
    </svg>
  )
})

Logo.displayName = 'Logo'

export default Logo
