'use client'

import { useState, useRef, useEffect } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface BeforeAfterSliderProps {
  beforeImage: string
  afterImage: string
  title: string
  improvements: string[]
  year: string
}

export default function BeforeAfterSlider({ 
  beforeImage, 
  afterImage, 
  title, 
  improvements, 
  year 
}: BeforeAfterSliderProps) {
  const [sliderPosition, setSliderPosition] = useState(50)
  const [isDragging, setIsDragging] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  const handleMouseDown = () => {
    setIsDragging(true)
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !containerRef.current) return
    
    const rect = containerRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const percentage = (x / rect.width) * 100
    setSliderPosition(Math.max(0, Math.min(100, percentage)))
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  const handleTouchStart = () => {
    setIsDragging(true)
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging || !containerRef.current) return
    
    const rect = containerRef.current.getBoundingClientRect()
    const x = e.touches[0].clientX - rect.left
    const percentage = (x / rect.width) * 100
    setSliderPosition(Math.max(0, Math.min(100, percentage)))
  }

  const handleTouchEnd = () => {
    setIsDragging(false)
  }

  useEffect(() => {
    const handleGlobalMouseUp = () => setIsDragging(false)
    const handleGlobalTouchEnd = () => setIsDragging(false)

    if (isDragging) {
      document.addEventListener('mouseup', handleGlobalMouseUp)
      document.addEventListener('touchend', handleGlobalTouchEnd)
    }

    return () => {
      document.removeEventListener('mouseup', handleGlobalMouseUp)
      document.removeEventListener('touchend', handleGlobalTouchEnd)
    }
  }, [isDragging])

  return (
    <div className="relative aspect-video bg-pr-subtle/30 rounded-2xl overflow-hidden">
      {/* Before/After Images Container */}
      <div 
        ref={containerRef}
        className="relative w-full h-full cursor-col-resize"
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {/* After Image (right side) */}
        <div className="absolute inset-0">
          <div className="w-full h-full bg-pr-subtle/50 flex items-center justify-center">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-pr-turquoise/20 rounded-full flex items-center justify-center">
                <ChevronRight className="w-8 h-8 text-pr-turquoise" />
              </div>
              <p className="text-pr-neutral/60 text-sm">Imagine AFTER</p>
              <p className="text-xs text-pr-neutral/50">(Înlocuiește cu fotografie reală)</p>
            </div>
          </div>
        </div>

        {/* Before Image (left side) */}
        <div 
          className="absolute inset-0 overflow-hidden"
          style={{ width: `${sliderPosition}%` }}
        >
          <div className="w-full h-full bg-pr-subtle/50 flex items-center justify-center">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-pr-orange/20 rounded-full flex items-center justify-center">
                <ChevronLeft className="w-8 h-8 text-pr-orange" />
              </div>
              <p className="text-pr-neutral/60 text-sm">Imagine BEFORE</p>
              <p className="text-xs text-pr-neutral/50">(Înlocuiește cu fotografie reală)</p>
            </div>
          </div>
        </div>

        {/* Slider Line */}
        <div 
          className="absolute top-0 bottom-0 w-1 bg-pr-orange shadow-lg z-10"
          style={{ left: `${sliderPosition}%`, transform: 'translateX(-50%)' }}
        >
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-pr-orange rounded-full flex items-center justify-center shadow-lg">
            <div className="flex space-x-1">
              <div className="w-1 h-3 bg-white rounded-full"></div>
              <div className="w-1 h-3 bg-white rounded-full"></div>
            </div>
          </div>
        </div>

        {/* Labels */}
        <div className="absolute top-4 left-4 bg-pr-dark/80 text-white px-3 py-1 rounded-full text-sm font-medium">
          BEFORE
        </div>
        <div className="absolute top-4 right-4 bg-pr-dark/80 text-white px-3 py-1 rounded-full text-sm font-medium">
          AFTER
        </div>
      </div>

      {/* Info Panel */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-pr-dark/95 to-transparent p-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between">
          <div>
            <h3 className="text-xl font-heading font-semibold text-white mb-2">
              {title} ({year})
            </h3>
            <div className="flex flex-wrap gap-2">
              {improvements.map((improvement, index) => (
                <span 
                  key={index}
                  className="px-3 py-1 bg-pr-orange/20 text-pr-orange text-sm rounded-full border border-pr-orange/30"
                >
                  {improvement}
                </span>
              ))}
            </div>
          </div>
          <div className="mt-4 md:mt-0">
            <div className="text-sm text-pr-neutral/70">
              Glisează pentru a compara
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
