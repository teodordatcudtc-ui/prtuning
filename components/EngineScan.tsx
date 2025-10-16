'use client'

import { useState, useEffect } from 'react'

export default function EngineScan() {
  const [activeLine, setActiveLine] = useState(0)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
    const interval = setInterval(() => {
      setActiveLine(prev => (prev + 1) % 4)
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  const lines = [
    { id: 0, y: 20, delay: 0 },
    { id: 1, y: 40, delay: 0.5 },
    { id: 2, y: 60, delay: 1 },
    { id: 3, y: 80, delay: 1.5 },
  ]

  return (
    <div className={`relative w-96 h-96 transition-opacity duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
      {/* Engine outline */}
      <svg
        viewBox="0 0 100 100"
        className="w-full h-full text-pr-orange/30"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.5"
      >
        {/* Engine block */}
        <rect x="20" y="30" width="60" height="40" rx="2" />
        
        {/* Cylinders */}
        <rect x="25" y="25" width="8" height="50" rx="1" />
        <rect x="35" y="25" width="8" height="50" rx="1" />
        <rect x="45" y="25" width="8" height="50" rx="1" />
        <rect x="55" y="25" width="8" height="50" rx="1" />
        <rect x="65" y="25" width="8" height="50" rx="1" />
        
        {/* Valves */}
        <circle cx="29" cy="20" r="1.5" fill="currentColor" />
        <circle cx="39" cy="20" r="1.5" fill="currentColor" />
        <circle cx="49" cy="20" r="1.5" fill="currentColor" />
        <circle cx="59" cy="20" r="1.5" fill="currentColor" />
        <circle cx="69" cy="20" r="1.5" fill="currentColor" />
        
        {/* Turbo */}
        <circle cx="85" cy="40" r="8" fill="none" stroke="currentColor" strokeWidth="1" />
        <path d="M85 32 L85 48 M78 40 L92 40" stroke="currentColor" strokeWidth="0.5" />
        
        {/* Exhaust */}
        <path d="M80 40 L90 40 L95 35 L95 45 L90 50 L80 50" fill="none" stroke="currentColor" strokeWidth="0.5" />
      </svg>

      {/* Scanning lines */}
      {lines.map((line) => (
        <div
          key={line.id}
          className={`absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-pr-orange to-transparent transition-all duration-500 ${
            activeLine === line.id ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            top: `${line.y}%`,
            animationDelay: `${line.delay}s`,
          }}
        />
      ))}

      {/* Performance indicators */}
      <div className="absolute top-4 right-4 space-y-2">
        <div className="flex items-center space-x-2 text-pr-turquoise text-sm">
          <div className="w-2 h-2 bg-pr-turquoise rounded-full animate-pulse"></div>
          <span>HP: +25%</span>
        </div>
        <div className="flex items-center space-x-2 text-pr-orange text-sm">
          <div className="w-2 h-2 bg-pr-orange rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
          <span>Torque: +30%</span>
        </div>
        <div className="flex items-center space-x-2 text-pr-turquoise text-sm">
          <div className="w-2 h-2 bg-pr-turquoise rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
          <span>Fuel: -15%</span>
        </div>
      </div>

      {/* Glow effect */}
      <div className="absolute inset-0 bg-pr-orange/5 rounded-full blur-xl animate-pulse-slow"></div>
    </div>
  )
}
