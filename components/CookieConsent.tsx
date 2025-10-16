'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { X, Cookie } from 'lucide-react'

export default function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent')
    if (!consent) {
      setIsVisible(true)
    }
  }, [])

  const acceptCookies = () => {
    localStorage.setItem('cookie-consent', 'accepted')
    setIsVisible(false)
  }

  const declineCookies = () => {
    localStorage.setItem('cookie-consent', 'declined')
    setIsVisible(false)
  }

  if (!isVisible) return null

  return (
    <div className="fixed bottom-4 left-4 right-4 md:left-auto md:right-4 md:max-w-md z-50">
      <div className="bg-pr-dark/95 backdrop-blur-md border border-pr-orange/20 rounded-lg p-4 shadow-xl">
        <div className="flex items-start space-x-3">
          <Cookie className="w-6 h-6 text-pr-orange flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <h3 className="text-sm font-semibold text-pr-orange mb-2">
              Utilizăm Cookie-uri
            </h3>
            <p className="text-xs text-pr-neutral/80 mb-3 leading-relaxed">
              Folosim cookie-uri pentru a îmbunătăți experiența ta pe site-ul nostru. 
              Continuând să navighezi, accepti utilizarea cookie-urilor conform 
              <Link href="/politica-confidentialitate" className="text-pr-orange hover:underline ml-1">
                Politicii de Confidențialitate
              </Link>.
            </p>
            <div className="flex space-x-2">
              <button
                onClick={acceptCookies}
                className="btn-primary text-xs py-2 px-4"
              >
                Accept
              </button>
              <button
                onClick={declineCookies}
                className="btn-outline text-xs py-2 px-4"
              >
                Refuz
              </button>
            </div>
          </div>
          <button
            onClick={declineCookies}
            className="text-pr-neutral/60 hover:text-pr-orange transition-colors"
            aria-label="Închide"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
