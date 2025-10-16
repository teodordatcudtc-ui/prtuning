'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X, Phone, MapPin } from 'lucide-react'
import Logo from './Logo'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navigation = [
    { name: 'Acasă', href: '/' },
    { name: 'Despre Noi', href: '/despre' },
    { name: 'Servicii', href: '/servicii' },
    { name: 'Galerie', href: '/galerie' },
    { name: 'Blog', href: '/blog' },
    { name: 'Contact', href: '/contact' },
  ]

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-pr-dark/95 backdrop-blur-md border-b border-pr-orange/20' 
        : 'bg-transparent'
    }`}>
      {/* Top bar with contact info */}
      <div className="bg-pr-orange/10 border-b border-pr-orange/20">
        <div className="container-custom">
          <div className="flex items-center justify-between py-2 text-sm">
            <div className="flex items-center space-x-4">
              <a 
                href="tel:0768423978" 
                className="flex items-center space-x-2 text-pr-neutral hover:text-pr-orange transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>0768423978</span>
              </a>
              <div className="hidden sm:flex items-center space-x-2 text-pr-neutral/80">
                <MapPin className="w-4 h-4" />
                <span>Drumul Fermei 123, Popești-Leordeni</span>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <a 
                href="https://www.tiktok.com/@powerbypr" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-pr-neutral hover:text-pr-orange transition-colors"
              >
                TikTok
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <nav className="container-custom">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <Logo className="w-12 h-12 group-hover:scale-110 transition-transform duration-300" />
            <div className="hidden sm:block">
              <h1 className="text-2xl font-heading font-bold text-pr-orange">PRTuning</h1>
              <p className="text-xs text-pr-neutral/70 uppercase tracking-wider">Performance & Reliability</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-pr-neutral hover:text-pr-orange transition-colors duration-300 font-medium uppercase tracking-wider text-sm"
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center space-x-4">
            <a 
              href="tel:0768423978" 
              className="btn-primary text-sm"
            >
              Sună Acum
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 text-pr-neutral hover:text-pr-orange transition-colors"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden border-t border-pr-orange/20 bg-pr-dark/95 backdrop-blur-md">
            <div className="py-4 space-y-2">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="block px-4 py-3 text-pr-neutral hover:text-pr-orange hover:bg-pr-orange/10 transition-colors duration-300 font-medium uppercase tracking-wider"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <div className="px-4 pt-4 border-t border-pr-orange/20">
                <a 
                  href="tel:0768423978" 
                  className="btn-primary w-full text-center block"
                >
                  Sună Acum
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
