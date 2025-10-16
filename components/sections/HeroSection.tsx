'use client'

import { useState, useEffect } from 'react'
import { ChevronDown, Play, Phone, Calendar, Zap, Settings, Search } from 'lucide-react'
import EngineScan from '@/components/EngineScan'

export default function HeroSection() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden hero-bg">
      {/* Engine pattern background */}
      <div className="absolute inset-0 engine-pattern opacity-30"></div>
      
      {/* Animated scan lines */}
      <div className="absolute inset-0">
        <div className="scan-line active"></div>
        <div className="scan-line active" style={{ animationDelay: '1s' }}></div>
        <div className="scan-line active" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Engine scan animation */}
      <div className="absolute inset-0 flex items-center justify-center opacity-20">
        <EngineScan />
      </div>

      {/* Dark overlay for better text visibility */}
      <div className="absolute inset-0 bg-pr-dark/40"></div>

      {/* Main content */}
      <div className="relative z-10 container-custom text-center px-4">
        <div className={`transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Logo and title */}
          <div className="mb-8">
            <h1 className="text-5xl md:text-7xl font-heading font-bold text-white mb-4 text-shadow-lg">
              <span className="text-gradient">PRTuning</span>
            </h1>
            <p className="text-xl md:text-2xl text-pr-neutral/90 font-medium mb-2">
              Performance & Reliability
            </p>
            <p className="text-lg text-pr-neutral/70 max-w-2xl mx-auto">
              Atelier profesional de tuning auto în Popești-Leordeni. 
              Maximizează performanța mașinii tale cu serviciile noastre de chiptuning, 
              DPF, EGR, AdBlue și diagnoză auto.
            </p>
          </div>

          {/* Service preview images */}
          <div className="mb-8 max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="aspect-video bg-pr-subtle/30 rounded-xl overflow-hidden border border-pr-neutral/20 group hover:border-pr-orange/50 transition-colors duration-300">
                <div className="w-full h-full flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-12 h-12 mx-auto mb-2 bg-pr-orange/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <Zap className="w-6 h-6 text-pr-orange" />
                    </div>
                    <p className="text-pr-neutral/60 text-sm font-medium">Chiptuning</p>
                    <p className="text-pr-neutral/40 text-xs">+25% Putere</p>
                  </div>
                </div>
              </div>
              <div className="aspect-video bg-pr-subtle/30 rounded-xl overflow-hidden border border-pr-neutral/20 group hover:border-pr-turquoise/50 transition-colors duration-300">
                <div className="w-full h-full flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-12 h-12 mx-auto mb-2 bg-pr-turquoise/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <Settings className="w-6 h-6 text-pr-turquoise" />
                    </div>
                    <p className="text-pr-neutral/60 text-sm font-medium">DPF/EGR</p>
                    <p className="text-pr-neutral/40 text-xs">Curățare</p>
                  </div>
                </div>
              </div>
              <div className="aspect-video bg-pr-subtle/30 rounded-xl overflow-hidden border border-pr-neutral/20 group hover:border-pr-orange/50 transition-colors duration-300">
                <div className="w-full h-full flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-12 h-12 mx-auto mb-2 bg-pr-orange/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <Search className="w-6 h-6 text-pr-orange" />
                    </div>
                    <p className="text-pr-neutral/60 text-sm font-medium">Diagnoză</p>
                    <p className="text-pr-neutral/40 text-xs">OBD Scan</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <a 
              href="tel:0768423978" 
              className="btn-primary text-base px-6 py-3 glow-effect group inline-flex items-center"
            >
              <Phone className="w-4 h-4 mr-2 group-hover:animate-pulse" />
              Sună Acum
            </a>
            <button className="btn-secondary text-base px-6 py-3 group inline-flex items-center">
              <Calendar className="w-4 h-4 mr-2 group-hover:animate-bounce" />
              Programează-te
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-pr-orange mb-2">500+</div>
              <div className="text-sm text-pr-neutral/70 uppercase tracking-wider">Mașini Tuning</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-pr-turquoise mb-2">8+</div>
              <div className="text-sm text-pr-neutral/70 uppercase tracking-wider">Ani Experiență</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-pr-orange mb-2">100%</div>
              <div className="text-sm text-pr-neutral/70 uppercase tracking-wider">Satisfacție</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-pr-turquoise mb-2">24h</div>
              <div className="text-sm text-pr-neutral/70 uppercase tracking-wider">Suport Tehnic</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce-slow">
        <ChevronDown className="w-8 h-8 text-pr-orange" />
      </div>

      {/* Floating action buttons for mobile */}
      <div className="sticky-mobile-bar lg:hidden">
        <div className="flex items-center justify-around py-2">
          <a 
            href="tel:0768423978" 
            className="flex flex-col items-center space-y-1 text-pr-orange"
          >
            <Phone className="w-5 h-5" />
            <span className="text-xs font-medium">Sună</span>
          </a>
          <button className="flex flex-col items-center space-y-1 text-pr-turquoise">
            <Calendar className="w-5 h-5" />
            <span className="text-xs font-medium">Programează</span>
          </button>
          <a 
            href="https://www.google.com/maps/search/?api=1&query=Drumul+Fermei+123+Popești-Leordeni"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center space-y-1 text-pr-orange"
          >
            <Play className="w-5 h-5" />
            <span className="text-xs font-medium">Direcții</span>
          </a>
        </div>
      </div>
    </section>
  )
}
