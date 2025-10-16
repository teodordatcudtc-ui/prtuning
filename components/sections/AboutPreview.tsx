import Link from 'next/link'
import { Award, Users, Clock, Shield, Wrench, Zap, Settings, CheckCircle } from 'lucide-react'

const stats = [
  { icon: Award, value: '500+', label: 'Mașini Tuning', color: 'text-pr-orange' },
  { icon: Users, value: '8+', label: 'Ani Experiență', color: 'text-pr-turquoise' },
  { icon: Shield, value: '100%', label: 'Satisfacție Client', color: 'text-pr-orange' },
  { icon: Clock, value: '24h', label: 'Suport Tehnic', color: 'text-pr-turquoise' },
]

export default function AboutPreview() {
  return (
    <section className="section-padding bg-pr-dark">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">
              Despre <span className="text-gradient">PRTuning</span>
            </h2>
            <p className="text-lg text-pr-neutral/80 mb-6 leading-relaxed">
              Cu peste 8 ani de experiență în domeniul tuning-ului auto, PRTuning este 
              atelierul de încredere pentru toți pasionații de performanță din România. 
              Specializați în chiptuning, DPF, EGR, AdBlue și diagnoză auto, oferim 
              soluții complete pentru maximizarea performanței mașinii tale.
            </p>
            <p className="text-pr-neutral/70 mb-8 leading-relaxed">
              Echipa noastră de tehnicieni specializați folosește echipamente de ultimă 
              generație și software-uri profesionale pentru a oferi rezultate de calitate 
              superioară. Fiecare proiect este abordat cu atenție la detalii și respectarea 
              standardelor de siguranță.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6 mb-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className={`w-12 h-12 mx-auto mb-3 ${stat.color} flex items-center justify-center`}>
                    <stat.icon className="w-6 h-6" />
                  </div>
                  <div className={`text-2xl font-bold ${stat.color} mb-1`}>
                    {stat.value}
                  </div>
                  <div className="text-sm text-pr-neutral/70">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/despre" className="btn-primary">
                Află Mai Multe
              </Link>
              <a 
                href="tel:0768423978" 
                className="btn-secondary"
              >
                Contactează-ne
              </a>
            </div>
          </div>

          {/* Image gallery */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="aspect-square bg-gradient-to-br from-pr-subtle to-pr-subtle/50 rounded-xl overflow-hidden group hover:scale-105 transition-transform duration-300">
                <div className="w-full h-full flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 mx-auto mb-2 bg-pr-orange/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <Wrench className="w-8 h-8 text-pr-orange" />
                    </div>
                    <p className="text-pr-neutral/60 text-xs font-medium">Atelier</p>
                  </div>
                </div>
              </div>
              <div className="aspect-square bg-gradient-to-br from-pr-subtle to-pr-subtle/50 rounded-xl overflow-hidden group hover:scale-105 transition-transform duration-300">
                <div className="w-full h-full flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 mx-auto mb-2 bg-pr-turquoise/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <Zap className="w-8 h-8 text-pr-turquoise" />
                    </div>
                    <p className="text-pr-neutral/60 text-xs font-medium">Echipamente</p>
                  </div>
                </div>
              </div>
              <div className="aspect-square bg-gradient-to-br from-pr-subtle to-pr-subtle/50 rounded-xl overflow-hidden group hover:scale-105 transition-transform duration-300">
                <div className="w-full h-full flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 mx-auto mb-2 bg-pr-orange/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <Settings className="w-8 h-8 text-pr-orange" />
                    </div>
                    <p className="text-pr-neutral/60 text-xs font-medium">Proces</p>
                  </div>
                </div>
              </div>
              <div className="aspect-square bg-gradient-to-br from-pr-subtle to-pr-subtle/50 rounded-xl overflow-hidden group hover:scale-105 transition-transform duration-300">
                <div className="w-full h-full flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 mx-auto mb-2 bg-pr-turquoise/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <CheckCircle className="w-8 h-8 text-pr-turquoise" />
                    </div>
                    <p className="text-pr-neutral/60 text-xs font-medium">Rezultat</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Floating elements */}
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-pr-orange/20 rounded-full flex items-center justify-center animate-pulse-slow">
              <Shield className="w-8 h-8 text-pr-orange" />
            </div>
            <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-pr-turquoise/20 rounded-full flex items-center justify-center animate-bounce-slow">
              <Users className="w-6 h-6 text-pr-turquoise" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
