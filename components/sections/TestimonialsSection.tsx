'use client'

import { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react'

const testimonials = [
  {
    id: 1,
    name: 'Alexandru M.',
    car: 'BMW 320d 2019',
    service: 'Chiptuning Stage 1',
    rating: 5,
    text: 'Serviciu excelent! Am primit exact ceea ce mi-am dorit - performanță îmbunătățită și consum redus. Echipa PRTuning este foarte profesională și tehnicienii știu exact ce fac.',
    avatar: '/images/avatars/alexandru.jpg'
  },
  {
    id: 2,
    name: 'Maria C.',
    car: 'Audi A4 2.0 TDI 2020',
    service: 'DPF + EGR',
    rating: 5,
    text: 'Mașina mea avea probleme cu DPF-ul și consumul era foarte mare. După intervenția de la PRTuning, totul funcționează perfect. Recomand cu încredere!',
    avatar: '/images/avatars/maria.jpg'
  },
  {
    id: 3,
    name: 'Cristian P.',
    car: 'VW Golf 7 GTD 2018',
    service: 'Chiptuning Stage 2',
    rating: 5,
    text: 'Am ales Stage 2 pentru Golf-ul meu și rezultatul a depășit așteptările. Puterea a crescut semnificativ, iar consumul s-a redus. Serviciul este de calitate superioară.',
    avatar: '/images/avatars/cristian.jpg'
  },
  {
    id: 4,
    name: 'Andreea L.',
    car: 'Mercedes C220d 2021',
    service: 'Diagnoză + Chiptuning',
    rating: 5,
    text: 'Foarte mulțumită de serviciile PRTuning. Diagnosticul a fost foarte detaliat, iar chiptuning-ul a făcut diferența. Echipa este foarte prietenoasă și explică totul pas cu pas.',
    avatar: '/images/avatars/andreea.jpg'
  },
  {
    id: 5,
    name: 'Bogdan S.',
    car: 'BMW 118d 2017',
    service: 'AdBlue + DPF',
    rating: 5,
    text: 'Problemele cu AdBlue și DPF au fost rezolvate rapid și eficient. Prețul a fost corect și calitatea serviciului este excelentă. Voi reveni cu siguranță!',
    avatar: '/images/avatars/bogdan.jpg'
  }
]

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [isAutoPlaying])

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    setIsAutoPlaying(false)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
    setIsAutoPlaying(false)
  }

  const goToTestimonial = (index: number) => {
    setCurrentIndex(index)
    setIsAutoPlaying(false)
  }

  const currentTestimonial = testimonials[currentIndex]

  return (
    <section className="section-padding bg-pr-dark">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">
            Ce Spun <span className="text-gradient">Clienții Noștri</span>
          </h2>
          <p className="text-xl text-pr-neutral/80 max-w-3xl mx-auto">
            Poveștile de succes ale clienților noștri demonstrează calitatea și 
            profesionalismul serviciilor PRTuning
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Main testimonial */}
          <div className="relative">
            <div className="card p-8 md:p-12 text-center">
              <Quote className="w-12 h-12 text-pr-orange mx-auto mb-6 opacity-50" />
              
              <blockquote className="text-lg md:text-xl text-pr-neutral/90 mb-8 leading-relaxed">
                &ldquo;{currentTestimonial.text}&rdquo;
              </blockquote>

              <div className="flex items-center justify-center space-x-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`w-5 h-5 ${
                      i < currentTestimonial.rating 
                        ? 'text-pr-orange fill-current' 
                        : 'text-pr-neutral/30'
                    }`} 
                  />
                ))}
              </div>

              <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-6">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-pr-orange/20 rounded-full flex items-center justify-center">
                    <span className="text-pr-orange font-bold text-lg">
                      {currentTestimonial.name.charAt(0)}
                    </span>
                  </div>
                  <div className="text-left">
                    <div className="font-semibold text-white text-lg">
                      {currentTestimonial.name}
                    </div>
                    <div className="text-pr-neutral/70">
                      {currentTestimonial.car}
                    </div>
                    <div className="text-pr-orange text-sm">
                      {currentTestimonial.service}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation arrows */}
            <button
              onClick={prevTestimonial}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-pr-dark/80 hover:bg-pr-dark text-white p-3 rounded-full transition-all duration-300 hover:scale-110"
              aria-label="Testimonial anterior"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={nextTestimonial}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-pr-dark/80 hover:bg-pr-dark text-white p-3 rounded-full transition-all duration-300 hover:scale-110"
              aria-label="Testimonial următor"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Dots navigation */}
          <div className="flex justify-center space-x-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goToTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex 
                    ? 'bg-pr-orange scale-125' 
                    : 'bg-pr-neutral/30 hover:bg-pr-neutral/50'
                }`}
                aria-label={`Testimonial ${index + 1}`}
              />
            ))}
          </div>

          {/* Auto-play toggle */}
          <div className="flex justify-center mt-6">
            <button
              onClick={() => setIsAutoPlaying(!isAutoPlaying)}
              className={`px-4 py-2 rounded-full text-sm transition-all duration-300 ${
                isAutoPlaying 
                  ? 'bg-pr-orange text-white' 
                  : 'bg-pr-subtle text-pr-neutral/70 hover:bg-pr-subtle/70'
              }`}
            >
              {isAutoPlaying ? 'Pauză' : 'Redă'} Auto
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          <div className="text-center">
            <div className="text-4xl font-bold text-pr-orange mb-2">500+</div>
            <div className="text-pr-neutral/70">Clienți Mulțumiți</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-pr-turquoise mb-2">4.9/5</div>
            <div className="text-pr-neutral/70">Rating Mediu</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-pr-orange mb-2">100%</div>
            <div className="text-pr-neutral/70">Recomandări</div>
          </div>
        </div>
      </div>
    </section>
  )
}
