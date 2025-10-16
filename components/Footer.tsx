import Link from 'next/link'
import { Phone, MapPin, Mail, Clock, Facebook, Instagram, Youtube } from 'lucide-react'
import Logo from './Logo'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const services = [
    { name: 'Chiptuning Stage 1/2', href: '/servicii/chiptuning' },
    { name: 'DPF', href: '/servicii/dpf' },
    { name: 'EGR', href: '/servicii/egr' },
    { name: 'AdBlue', href: '/servicii/adblue' },
    { name: 'Diagnoză Auto', href: '/servicii/diagnoza' },
  ]

  const quickLinks = [
    { name: 'Acasă', href: '/' },
    { name: 'Despre Noi', href: '/despre' },
    { name: 'Servicii', href: '/servicii' },
    { name: 'Galerie', href: '/galerie' },
    { name: 'Blog', href: '/blog' },
    { name: 'Contact', href: '/contact' },
  ]

  const legalLinks = [
    { name: 'Politica de Confidențialitate', href: '/politica-confidentialitate' },
    { name: 'Termeni și Condiții', href: '/termeni-conditii' },
  ]

  return (
    <footer className="bg-pr-dark border-t border-pr-orange/20">
      {/* Main footer content */}
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <Logo className="w-10 h-10" />
              <div>
                <h3 className="text-xl font-heading font-bold text-pr-orange">PRTuning</h3>
                <p className="text-sm text-pr-neutral/70 uppercase tracking-wider">Performance & Reliability</p>
              </div>
            </div>
            <p className="text-pr-neutral/80 text-sm leading-relaxed">
              Atelier profesional de tuning auto în Popești-Leordeni. Oferim servicii complete 
              de chiptuning, DPF, EGR, AdBlue și diagnoză auto pentru performanță maximă.
            </p>
            <div className="flex space-x-4">
              <a 
                href="https://www.tiktok.com/@powerbypr" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-pr-neutral/60 hover:text-pr-orange transition-colors"
                aria-label="TikTok"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-heading font-semibold text-pr-orange mb-4">Servicii</h4>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service.name}>
                  <Link 
                    href={service.href}
                    className="text-pr-neutral/80 hover:text-pr-orange transition-colors text-sm"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-heading font-semibold text-pr-orange mb-4">Linkuri Rapide</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href}
                    className="text-pr-neutral/80 hover:text-pr-orange transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-heading font-semibold text-pr-orange mb-4">Contact</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-pr-orange mt-0.5 flex-shrink-0" />
                <div>
                  <a 
                    href="tel:0768423978" 
                    className="text-pr-neutral/80 hover:text-pr-orange transition-colors text-sm"
                  >
                    0768423978
                  </a>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-pr-orange mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-pr-neutral/80 text-sm">
                    Drumul Fermei 123<br />
                    Popești-Leordeni 077160
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <Clock className="w-5 h-5 text-pr-orange mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-pr-neutral/80 text-sm">
                    Luni - Vineri: 09:00 - 18:00<br />
                    Sâmbătă: 09:00 - 14:00<br />
                    Duminică: Închis
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-pr-orange/20 bg-pr-subtle/30">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row items-center justify-between py-6 space-y-4 md:space-y-0">
            <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-6">
              <p className="text-pr-neutral/60 text-sm">
                © {currentYear} PRTuning. Toate drepturile rezervate.
              </p>
              <div className="flex space-x-4">
                {legalLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    className="text-pr-neutral/60 hover:text-pr-orange transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>
            
            <div className="flex items-center space-x-2 text-pr-neutral/60 text-sm">
              <span>Dezvoltat cu</span>
              <span className="text-pr-orange">❤️</span>
              <span>pentru performanță</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
