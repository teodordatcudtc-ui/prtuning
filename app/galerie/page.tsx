import type { Metadata } from 'next'
import { Eye, ChevronLeft, ChevronRight, Star, Zap, TrendingUp, Fuel } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Galerie Before & After - PRTuning | Rezultate Tuning Auto',
  description: 'Descoperă rezultatele reale ale serviciilor noastre de tuning. Galerie before & after cu mașini tuning de la PRTuning. Contact: 0768423978',
  keywords: 'galerie tuning, before after, rezultate tuning, mașini tuning, popești-leordeni',
  openGraph: {
    title: 'Galerie Before & After - PRTuning',
    description: 'Descoperă rezultatele reale ale serviciilor noastre de tuning.',
  },
}

const galleryItems = [
  {
    id: 1,
    title: 'BMW 320d Stage 1',
    year: '2019',
    beforeImage: '/images/before-bmw-320d.jpg',
    afterImage: '/images/after-bmw-320d.jpg',
    improvements: ['+35 CP', '+45 Nm', '-12% Consum'],
    service: 'Chiptuning Stage 1',
    duration: '3 ore',
    price: '800 RON',
    description: 'Optimizare software pentru BMW 320d cu rezultate excepționale. Puterea a crescut cu 35 CP, cuplul cu 45 Nm, iar consumul s-a redus cu 12%.'
  },
  {
    id: 2,
    title: 'Audi A4 2.0 TDI',
    year: '2020',
    beforeImage: '/images/before-audi-a4.jpg',
    afterImage: '/images/after-audi-a4.jpg',
    improvements: ['+28 CP', '+40 Nm', '-15% Consum'],
    service: 'DPF + Chiptuning',
    duration: '4 ore',
    price: '1100 RON',
    description: 'Servicii complete pentru Audi A4: regenerare DPF și chiptuning Stage 1. Rezultatul: performanță îmbunătățită și consum redus semnificativ.'
  },
  {
    id: 3,
    title: 'VW Golf 7 GTD',
    year: '2018',
    beforeImage: '/images/before-vw-golf.jpg',
    afterImage: '/images/after-vw-golf.jpg',
    improvements: ['+42 CP', '+55 Nm', '-18% Consum'],
    service: 'Chiptuning Stage 2',
    duration: '5 ore',
    price: '1400 RON',
    description: 'Chiptuning Stage 2 pentru VW Golf 7 GTD. Modificări hardware și software pentru performanță maximă. Rezultate impresionante!'
  },
  {
    id: 4,
    title: 'Mercedes C220d',
    year: '2021',
    beforeImage: '/images/before-mercedes-c220.jpg',
    afterImage: '/images/after-mercedes-c220.jpg',
    improvements: ['+32 CP', '+38 Nm', '-14% Consum'],
    service: 'EGR + Chiptuning',
    duration: '4 ore',
    price: '1200 RON',
    description: 'Curățare EGR și chiptuning pentru Mercedes C220d. Mașina funcționează perfect și performanța a fost îmbunătățită considerabil.'
  },
  {
    id: 5,
    title: 'BMW 118d',
    year: '2017',
    beforeImage: '/images/before-bmw-118d.jpg',
    afterImage: '/images/after-bmw-118d.jpg',
    improvements: ['+25 CP', '+35 Nm', '-10% Consum'],
    service: 'AdBlue + Chiptuning',
    duration: '3 ore',
    price: '900 RON',
    description: 'Reparații AdBlue și chiptuning pentru BMW 118d. Problemele cu AdBlue au fost rezolvate și performanța a fost optimizată.'
  },
  {
    id: 6,
    title: 'Audi A3 2.0 TDI',
    year: '2019',
    beforeImage: '/images/before-audi-a3.jpg',
    afterImage: '/images/after-audi-a3.jpg',
    improvements: ['+30 CP', '+42 Nm', '-16% Consum'],
    service: 'Chiptuning Stage 1',
    duration: '3 ore',
    price: '800 RON',
    description: 'Chiptuning Stage 1 pentru Audi A3 2.0 TDI. Rezultate excelente cu creștere semnificativă a performanței și reducere consum.'
  }
]

const stats = [
  { icon: Zap, value: '500+', label: 'Mașini Tuning', color: 'text-pr-orange' },
  { icon: TrendingUp, value: '98%', label: 'Satisfacție Client', color: 'text-pr-turquoise' },
  { icon: Fuel, value: '8+', label: 'Ani Experiență', color: 'text-pr-orange' },
  { icon: Star, value: '4.9/5', label: 'Rating Mediu', color: 'text-pr-turquoise' }
]

export default function GaleriePage() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="section-padding hero-bg">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-heading font-bold text-white mb-6">
              Galerie <span className="text-gradient">Rezultate</span>
            </h1>
            <p className="text-xl text-pr-neutral/80 max-w-3xl mx-auto">
              Descoperă rezultatele reale ale serviciilor noastre de tuning. 
              Fiecare proiect demonstrează calitatea și profesionalismul serviciilor noastre.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-padding bg-pr-dark">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold text-white mb-6">
              Rezultatele Noastre
            </h2>
            <p className="text-xl text-pr-neutral/80 max-w-3xl mx-auto">
              Cifrele care demonstrează calitatea serviciilor PRTuning
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center group hover:scale-105 transition-transform duration-300">
                <div className={`w-16 h-16 mx-auto mb-4 ${stat.color} flex items-center justify-center group-hover:animate-pulse`}>
                  <stat.icon className="w-8 h-8" />
                </div>
                <div className={`text-3xl font-bold ${stat.color} mb-2`}>
                  {stat.value}
                </div>
                <div className="text-pr-neutral/70">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="section-padding bg-pr-subtle/10">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold text-white mb-6">
              Transformări Reale
            </h2>
            <p className="text-xl text-pr-neutral/80 max-w-3xl mx-auto">
              Fiecare mașină are povestea sa de succes
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {galleryItems.map((item, index) => (
              <div key={item.id} className="card group hover:scale-105 transition-all duration-300">
                <div className="aspect-video bg-pr-subtle/30 rounded-lg overflow-hidden mb-6">
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-16 h-16 mx-auto mb-4 bg-pr-orange/20 rounded-full flex items-center justify-center">
                        <Zap className="w-8 h-8 text-pr-orange" />
                      </div>
                      <p className="text-pr-neutral/60 text-sm">
                        Imagine rezultat<br />
                        (Înlocuiește cu fotografie reală)
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-heading font-semibold text-white mb-2">
                      {item.title} ({item.year})
                    </h3>
                    <p className="text-pr-neutral/80 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center">
                      <div className="text-lg font-bold text-pr-orange">{item.improvements[0]}</div>
                      <div className="text-xs text-pr-neutral/70">Putere</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-pr-turquoise">{item.improvements[1]}</div>
                      <div className="text-xs text-pr-neutral/70">Cuplu</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-pr-orange">{item.improvements[2]}</div>
                      <div className="text-xs text-pr-neutral/70">Consum</div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-sm text-pr-neutral/70">
                    <span>{item.service}</span>
                    <span>{item.duration}</span>
                    <span className="text-pr-orange font-medium">{item.price}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-pr-dark">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold text-white mb-6">
              Ce Spun Clienții Noștri
            </h2>
            <p className="text-xl text-pr-neutral/80 max-w-3xl mx-auto">
              Poveștile de succes ale clienților noștri
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card text-center group hover:scale-105 transition-transform duration-300">
              <div className="flex items-center justify-center space-x-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-pr-orange fill-current" />
                ))}
              </div>
              <blockquote className="text-pr-neutral/80 mb-4 italic">
                &ldquo;Serviciu excelent! BMW-ul meu funcționează perfect după chiptuning. 
                Recomand cu încredere PRTuning!&rdquo;
              </blockquote>
              <div className="font-semibold text-white">Alexandru M.</div>
              <div className="text-sm text-pr-neutral/70">BMW 320d 2019</div>
            </div>
            <div className="card text-center group hover:scale-105 transition-transform duration-300">
              <div className="flex items-center justify-center space-x-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-pr-orange fill-current" />
                ))}
              </div>
              <blockquote className="text-pr-neutral/80 mb-4 italic">
                &ldquo;Problemele cu DPF-ul au fost rezolvate rapid și eficient. 
                Echipa este foarte profesională!&rdquo;
              </blockquote>
              <div className="font-semibold text-white">Maria C.</div>
              <div className="text-sm text-pr-neutral/70">Audi A4 2.0 TDI 2020</div>
            </div>
            <div className="card text-center group hover:scale-105 transition-transform duration-300">
              <div className="flex items-center justify-center space-x-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-pr-orange fill-current" />
                ))}
              </div>
              <blockquote className="text-pr-neutral/80 mb-4 italic">
                &ldquo;Stage 2 pentru Golf-ul meu a depășit așteptările. 
                Performanța este excepțională!&rdquo;
              </blockquote>
              <div className="font-semibold text-white">Cristian P.</div>
              <div className="text-sm text-pr-neutral/70">VW Golf 7 GTD 2018</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-br from-pr-orange/10 to-pr-turquoise/10">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-heading font-bold text-white mb-6">
              Vrei să Fii Următorul?
            </h2>
            <p className="text-xl text-pr-neutral/80 mb-8 max-w-2xl mx-auto">
              Contactează-ne pentru a începe transformarea mașinii tale 
              și să devii parte din galeria noastră de succes.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <a 
                href="tel:0768423978" 
                className="btn-primary text-lg px-8 py-4"
              >
                Sună Acum: 0768423978
              </a>
              <a 
                href="/contact" 
                className="btn-secondary text-lg px-8 py-4"
              >
                Programează Consultația
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
