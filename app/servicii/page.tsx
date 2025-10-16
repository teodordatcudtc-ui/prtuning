import type { Metadata } from 'next'
import Link from 'next/link'
import { Zap, Settings, Wrench, Droplets, Search, CheckCircle, Clock, Shield } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Servicii Tuning Auto - PRTuning | Chiptuning, DPF, EGR, AdBlue, Diagnoză',
  description: 'Servicii complete de tuning auto: chiptuning Stage 1/2, DPF, EGR, AdBlue, diagnoză auto. Atelier profesional în Popești-Leordeni. Contact: 0768423978',
  keywords: 'servicii tuning, chiptuning, DPF, EGR, AdBlue, diagnoză auto, popești-leordeni',
  openGraph: {
    title: 'Servicii Tuning Auto - PRTuning',
    description: 'Servicii complete de tuning auto: chiptuning Stage 1/2, DPF, EGR, AdBlue, diagnoză auto.',
  },
}

const services = [
  {
    name: 'Chiptuning Stage 1/2',
    slug: 'chiptuning',
    icon: Zap,
    description: 'Optimizare software pentru performanță maximă și eficiență combustibil',
    features: [
      'Optimizare software motor',
      'Creștere putere 25-45%',
      'Creștere cuplu 30-55%',
      'Reducere consum 15-20%',
      'Garantie 2 ani',
      'Suport tehnic 24/7'
    ],
    process: [
      'Diagnostic complet mașină',
      'Backup software original',
      'Optimizare parametri motor',
      'Testare performanță',
      'Verificare funcționare',
      'Livrare documentație'
    ],
    price: 'De la 800 RON',
    duration: '2-4 ore',
    color: 'from-pr-orange to-orange-600'
  },
  {
    name: 'DPF',
    slug: 'dpf',
    icon: Settings,
    description: 'Curățare și regenerare sistem DPF pentru performanță optimă',
    features: [
      'Regenerare forțată DPF',
      'Curățare chimică completă',
      'Diagnostic sistem AdBlue',
      'Verificare senzori',
      'Testare performanță',
      'Garantie 1 an'
    ],
    process: [
      'Diagnostic DPF și senzori',
      'Regenerare forțată',
      'Curățare chimică',
      'Verificare funcționare',
      'Testare performanță',
      'Raport tehnic detaliat'
    ],
    price: 'De la 300 RON',
    duration: '1-2 ore',
    color: 'from-pr-turquoise to-cyan-600'
  },
  {
    name: 'EGR',
    slug: 'egr',
    icon: Wrench,
    description: 'Servicii complete pentru sistem EGR - curățare și reparații',
    features: [
      'Curățare EGR completă',
      'Reparații și înlocuiri',
      'Optimizare sistem',
      'Diagnostic senzori',
      'Testare funcționare',
      'Garantie 6 luni'
    ],
    process: [
      'Demontare sistem EGR',
      'Curățare profesională',
      'Verificare componente',
      'Reparații necesare',
      'Montare și testare',
      'Verificare finală'
    ],
    price: 'De la 200 RON',
    duration: '2-3 ore',
    color: 'from-pr-orange to-orange-500'
  },
  {
    name: 'AdBlue',
    slug: 'adblue',
    icon: Droplets,
    description: 'Servicii pentru sistem AdBlue - diagnostic și reparații',
    features: [
      'Diagnostic sistem AdBlue',
      'Curățare injector',
      'Verificare pompe',
      'Testare senzori',
      'Reparații complete',
      'Garantie 6 luni'
    ],
    process: [
      'Diagnostic complet sistem',
      'Curățare injector AdBlue',
      'Verificare pompe și senzori',
      'Reparații necesare',
      'Testare funcționare',
      'Verificare finală'
    ],
    price: 'De la 150 RON',
    duration: '1-2 ore',
    color: 'from-pr-turquoise to-cyan-500'
  },
  {
    name: 'Diagnoză Auto',
    slug: 'diagnoza',
    icon: Search,
    description: 'Diagnostic complet cu echipamente profesionale de ultimă generație',
    features: [
      'Scanare OBD completă',
      'Diagnostic toate sistemele',
      'Raport tehnic detaliat',
      'Recomandări reparații',
      'Verificare coduri eroare',
      'Suport tehnic'
    ],
    process: [
      'Conectare echipament diagnostic',
      'Scanare toate modulele',
      'Analiză coduri eroare',
      'Verificare parametri',
      'Generare raport',
      'Explicare rezultate'
    ],
    price: 'De la 100 RON',
    duration: '30-60 min',
    color: 'from-pr-orange to-orange-400'
  }
]

export default function ServicesPage() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="section-padding hero-bg">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-heading font-bold text-white mb-6">
              Serviciile <span className="text-gradient">PRTuning</span>
            </h1>
            <p className="text-xl text-pr-neutral/80 max-w-3xl mx-auto">
              Oferim servicii complete de tuning auto pentru performanță maximă și fiabilitate. 
              Fiecare intervenție este executată cu precizie și atenție la detalii.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding bg-pr-dark">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <ServiceCard key={service.slug} service={service} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-pr-subtle/10">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold text-white mb-6">
              De Ce Să Ne Alegi?
            </h2>
            <p className="text-xl text-pr-neutral/80 max-w-3xl mx-auto">
              Avantajele care ne fac atelierul de referință în tuning auto
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card text-center group hover:scale-105 transition-transform duration-300">
              <div className="w-16 h-16 mx-auto mb-4 bg-pr-orange/20 rounded-full flex items-center justify-center group-hover:bg-pr-orange/30 transition-colors duration-300">
                <Shield className="w-8 h-8 text-pr-orange" />
              </div>
              <h3 className="text-xl font-heading font-semibold text-white mb-3">
                Experiență Vastă
              </h3>
              <p className="text-pr-neutral/70 leading-relaxed">
                Peste 8 ani de experiență și 500+ mașini tuning cu succes
              </p>
            </div>
            <div className="card text-center group hover:scale-105 transition-transform duration-300">
              <div className="w-16 h-16 mx-auto mb-4 bg-pr-turquoise/20 rounded-full flex items-center justify-center group-hover:bg-pr-turquoise/30 transition-colors duration-300">
                <Clock className="w-8 h-8 text-pr-turquoise" />
              </div>
              <h3 className="text-xl font-heading font-semibold text-white mb-3">
                Echipamente Moderne
              </h3>
              <p className="text-pr-neutral/70 leading-relaxed">
                Software și echipamente de ultimă generație pentru rezultate perfecte
              </p>
            </div>
            <div className="card text-center group hover:scale-105 transition-transform duration-300">
              <div className="w-16 h-16 mx-auto mb-4 bg-pr-orange/20 rounded-full flex items-center justify-center group-hover:bg-pr-orange/30 transition-colors duration-300">
                <CheckCircle className="w-8 h-8 text-pr-orange" />
              </div>
              <h3 className="text-xl font-heading font-semibold text-white mb-3">
                Garantie Completă
              </h3>
              <p className="text-pr-neutral/70 leading-relaxed">
                Garantie pentru toate serviciile și suport tehnic 24/7
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Service Process Gallery */}
      <section className="section-padding bg-pr-subtle/10">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold text-white mb-6">
              Procesul <span className="text-gradient">de Lucru</span>
            </h2>
            <p className="text-xl text-pr-neutral/80 max-w-3xl mx-auto">
              Cum transformăm mașina ta într-o mașină de performanță superioară
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="aspect-square bg-pr-subtle/30 rounded-xl overflow-hidden group hover:scale-105 transition-transform duration-300">
              <div className="w-full h-full flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-3 bg-pr-orange/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Search className="w-8 h-8 text-pr-orange" />
                  </div>
                  <p className="text-pr-neutral/60 text-sm font-medium">1. Diagnostic</p>
                  <p className="text-pr-neutral/40 text-xs">Analiză completă</p>
                </div>
              </div>
            </div>
            <div className="aspect-square bg-pr-subtle/30 rounded-xl overflow-hidden group hover:scale-105 transition-transform duration-300">
              <div className="w-full h-full flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-3 bg-pr-turquoise/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Settings className="w-8 h-8 text-pr-turquoise" />
                  </div>
                  <p className="text-pr-neutral/60 text-sm font-medium">2. Configurare</p>
                  <p className="text-pr-neutral/40 text-xs">Optimizare software</p>
                </div>
              </div>
            </div>
            <div className="aspect-square bg-pr-subtle/30 rounded-xl overflow-hidden group hover:scale-105 transition-transform duration-300">
              <div className="w-full h-full flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-3 bg-pr-orange/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Wrench className="w-8 h-8 text-pr-orange" />
                  </div>
                  <p className="text-pr-neutral/60 text-sm font-medium">3. Implementare</p>
                  <p className="text-pr-neutral/40 text-xs">Aplicare modificări</p>
                </div>
              </div>
            </div>
            <div className="aspect-square bg-pr-subtle/30 rounded-xl overflow-hidden group hover:scale-105 transition-transform duration-300">
              <div className="w-full h-full flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-3 bg-pr-turquoise/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <CheckCircle className="w-8 h-8 text-pr-turquoise" />
                  </div>
                  <p className="text-pr-neutral/60 text-sm font-medium">4. Testare</p>
                  <p className="text-pr-neutral/40 text-xs">Verificare finală</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-br from-pr-orange/10 to-pr-turquoise/10">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-heading font-bold text-white mb-6">
              Gata să Îmbunătățești Performanța Mașinii?
            </h2>
            <p className="text-xl text-pr-neutral/80 mb-8 max-w-2xl mx-auto">
              Contactează-ne pentru o consultație gratuită și descoperă 
              ce servicii sunt potrivite pentru mașina ta.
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

function ServiceCard({ service, index }: { service: any, index: number }) {
  return (
    <div className="card group hover:scale-105 transition-all duration-300 flex flex-col h-full">
      <div className="flex items-start space-x-4 mb-6">
        <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${service.color} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
          <service.icon className="w-8 h-8 text-white" />
        </div>
        <div className="flex-1">
          <h3 className="text-2xl font-heading font-semibold text-white mb-2">
            {service.name}
          </h3>
          <p className="text-pr-neutral/80 mb-4">
            {service.description}
          </p>
          <div className="flex items-center space-x-4 text-sm text-pr-neutral/70">
            <span className="flex items-center space-x-1">
              <Clock className="w-4 h-4" />
              <span>{service.duration}</span>
            </span>
            <span className="text-pr-orange font-medium">
              {service.price}
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6 flex-1">
        <div>
          <h4 className="text-lg font-semibold text-white mb-3">Ce Include:</h4>
          <ul className="space-y-2">
            {service.features.map((feature: string, idx: number) => (
              <li key={idx} className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-pr-orange flex-shrink-0" />
                <span className="text-pr-neutral/80 text-sm">{feature}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-lg font-semibold text-white mb-3">Procesul:</h4>
          <ul className="space-y-2">
            {service.process.map((step: string, idx: number) => (
              <li key={idx} className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-pr-turquoise rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-xs text-white font-bold">{idx + 1}</span>
                </div>
                <span className="text-pr-neutral/80 text-sm">{step}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flex space-x-3 mt-auto">
        <Link 
          href={`/servicii/${service.slug}`}
          className="btn-primary flex-1 text-center"
        >
          Află Mai Multe
        </Link>
        <a 
          href="tel:0768423978" 
          className="btn-outline flex-1 text-center"
        >
          Programează
        </a>
      </div>
    </div>
  )
}
