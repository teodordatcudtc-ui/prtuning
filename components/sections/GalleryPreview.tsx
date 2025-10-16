'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ChevronLeft, ChevronRight, Eye } from 'lucide-react'

const galleryItems = [
  {
    id: 1,
    title: 'BMW 320d Stage 1',
    beforeImage: '/images/before-bmw-320d.jpg',
    afterImage: '/images/after-bmw-320d.jpg',
    improvements: ['+35 CP', '+45 Nm', '-12% Consum'],
    year: '2019'
  },
  {
    id: 2,
    title: 'Audi A4 2.0 TDI',
    beforeImage: '/images/before-audi-a4.jpg',
    afterImage: '/images/after-audi-a4.jpg',
    improvements: ['+28 CP', '+40 Nm', '-15% Consum'],
    year: '2020'
  },
  {
    id: 3,
    title: 'VW Golf 7 GTD',
    beforeImage: '/images/before-vw-golf.jpg',
    afterImage: '/images/after-vw-golf.jpg',
    improvements: ['+42 CP', '+55 Nm', '-18% Consum'],
    year: '2018'
  },
  {
    id: 4,
    title: 'Mercedes C220d',
    beforeImage: '/images/before-mercedes-c220.jpg',
    afterImage: '/images/after-mercedes-c220.jpg',
    improvements: ['+32 CP', '+38 Nm', '-14% Consum'],
    year: '2021'
  }
]

export default function GalleryPreview() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % galleryItems.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + galleryItems.length) % galleryItems.length)
  }

  return (
    <section className="section-padding bg-pr-subtle/10">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">
            Rezultate <span className="text-gradient">Tuning</span>
          </h2>
          <p className="text-xl text-pr-neutral/80 max-w-3xl mx-auto">
            Descoperă rezultatele reale ale serviciilor noastre de tuning. 
            Fiecare proiect demonstrează calitatea și profesionalismul serviciilor noastre.
          </p>
        </div>

        {/* Main gallery */}
        <div className="relative max-w-4xl mx-auto mb-8">
          <div className="aspect-video bg-pr-subtle/30 rounded-2xl overflow-hidden">
            <div className="w-full h-full flex items-center justify-center">
              <div className="text-center">
                <div className="w-24 h-24 mx-auto mb-4 bg-pr-orange/20 rounded-full flex items-center justify-center">
                  <Eye className="w-12 h-12 text-pr-orange" />
                </div>
                <h3 className="text-2xl font-heading font-semibold text-white mb-2">
                  {galleryItems[currentIndex].title} ({galleryItems[currentIndex].year})
                </h3>
                <p className="text-pr-neutral/60 text-sm">
                  Imagine rezultat tuning<br />
                  (Înlocuiește cu fotografie reală)
                </p>
                <div className="mt-4 flex justify-center space-x-4">
                  {galleryItems[currentIndex].improvements.map((improvement, idx) => (
                    <span key={idx} className="px-3 py-1 bg-pr-orange/20 text-pr-orange text-sm rounded-full">
                      {improvement}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Navigation arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-pr-dark/80 hover:bg-pr-dark text-white p-3 rounded-full transition-all duration-300 hover:scale-110"
            aria-label="Slide anterior"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-pr-dark/80 hover:bg-pr-dark text-white p-3 rounded-full transition-all duration-300 hover:scale-110"
            aria-label="Slide următor"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        {/* Thumbnail navigation */}
        <div className="flex justify-center space-x-4 mb-8">
          {galleryItems.map((item, index) => (
            <button
              key={item.id}
              onClick={() => setCurrentIndex(index)}
              className={`w-16 h-16 rounded-lg overflow-hidden transition-all duration-300 ${
                index === currentIndex 
                  ? 'ring-2 ring-pr-orange scale-110' 
                  : 'opacity-60 hover:opacity-100 hover:scale-105'
              }`}
            >
              <div className="w-full h-full bg-pr-subtle/50 flex items-center justify-center">
                <Eye className="w-6 h-6 text-pr-orange" />
              </div>
            </button>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto mb-8">
          <div className="text-center">
            <div className="text-3xl font-bold text-pr-orange mb-2">500+</div>
            <div className="text-pr-neutral/70">Mașini Tuning</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-pr-turquoise mb-2">98%</div>
            <div className="text-pr-neutral/70">Satisfacție Client</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-pr-orange mb-2">8+</div>
            <div className="text-pr-neutral/70">Ani Experiență</div>
          </div>
        </div>

        <div className="text-center">
          <Link href="/galerie" className="btn-primary text-lg px-8 py-4">
            Vezi Toate Rezultatele
          </Link>
        </div>
      </div>
    </section>
  )
}
