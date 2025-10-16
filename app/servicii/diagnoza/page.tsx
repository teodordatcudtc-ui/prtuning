import type { Metadata } from 'next'
import { Search, CheckCircle, Clock, Shield, AlertTriangle, Settings } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Diagnoză Auto - PRTuning | Diagnostic Complet cu Echipamente Profesionale',
  description: 'Diagnostic auto complet cu echipamente de ultimă generație. Scanare OBD, verificare toate sistemele, raport tehnic detaliat. Contact: 0768423978',
  keywords: 'diagnoză auto, diagnostic auto, scanare OBD, verificare mașină, popești-leordeni',
  openGraph: {
    title: 'Diagnoză Auto - PRTuning',
    description: 'Diagnostic auto complet cu echipamente de ultimă generație.',
  },
}

const services = [
  {
    name: 'Diagnostic OBD Complet',
    description: 'Scanare completă a tuturor modulelor electronice ale mașinii',
    price: 'De la 100 RON',
    duration: '30-60 min',
    features: [
      'Scanare toate modulele',
      'Verificare coduri eroare',
      'Verificare parametri în timp real',
      'Raport tehnic detaliat',
      'Recomandări reparații'
    ]
  },
  {
    name: 'Diagnostic Avansat',
    description: 'Diagnostic avansat cu verificare detaliată a tuturor sistemelor',
    price: 'De la 150 RON',
    duration: '1-2 ore',
    features: [
      'Diagnostic complet toate sistemele',
      'Verificare senzori și actuatori',
      'Testare funcționare componente',
      'Raport tehnic extins',
      'Plan reparații personalizat'
    ]
  },
  {
    name: 'Diagnostic Pre-Cumpărare',
    description: 'Diagnostic complet pentru verificarea stării mașinii înainte de cumpărare',
    price: 'De la 200 RON',
    duration: '2-3 ore',
    features: [
      'Verificare completă starea mașinii',
      'Identificare probleme ascunse',
      'Evaluare costuri reparații',
      'Raport detaliat starea tehnică',
      'Recomandări cumpărare'
    ]
  }
]

const systems = [
  'Motor și transmisie',
  'Sistem de frânare (ABS, ESP)',
  'Sistem de siguranță (airbag, centură)',
  'Sistem de climatizare',
  'Sistem de iluminat',
  'Sistem de navigație și multimedia'
]

const process = [
  {
    step: 1,
    title: 'Conectare Echipament',
    description: 'Conectăm echipamentul de diagnostic la portul OBD al mașinii',
    icon: Settings
  },
  {
    step: 2,
    title: 'Scanare Module',
    description: 'Scanăm toate modulele electronice și identificăm problemele',
    icon: Search
  },
  {
    step: 3,
    title: 'Analiză Rezultate',
    description: 'Analizăm rezultatele și identificăm cauzele problemelor',
    icon: CheckCircle
  },
  {
    step: 4,
    title: 'Raport Final',
    description: 'Generăm raportul tehnic și explicăm rezultatele',
    icon: Shield
  }
]

export default function DiagnozaPage() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="section-padding hero-bg">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-heading font-bold text-white mb-6">
              <span className="text-gradient">Diagnoză Auto</span>
            </h1>
            <p className="text-xl text-pr-neutral/80 max-w-3xl mx-auto">
              Diagnostic complet cu echipamente profesionale de ultimă generație. 
              Identifică problemele mașinii tale cu precizie maximă.
            </p>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section-padding bg-pr-dark">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold text-white mb-6">
              Serviciile Noastre de Diagnostic
            </h2>
            <p className="text-xl text-pr-neutral/80 max-w-3xl mx-auto">
              Oferim diagnostic complet pentru toate tipurile de mașini
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="card group hover:scale-105 transition-all duration-300">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-pr-orange to-orange-400 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Search className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-heading font-semibold text-white mb-2">
                    {service.name}
                  </h3>
                  <p className="text-pr-neutral/80 mb-4">
                    {service.description}
                  </p>
                </div>

                <div className="mb-6">
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-pr-orange flex-shrink-0" />
                        <span className="text-pr-neutral/80 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center justify-between mb-6 p-4 bg-pr-subtle/30 rounded-lg">
                  <div>
                    <div className="text-xl font-bold text-pr-orange">{service.price}</div>
                    <div className="text-sm text-pr-neutral/70">Preț</div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-semibold text-white">{service.duration}</div>
                    <div className="text-sm text-pr-neutral/70">Durată</div>
                  </div>
                </div>

                <a 
                  href="tel:0768423978" 
                  className="btn-primary w-full text-center"
                >
                  Programează Diagnostic
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Systems Section */}
      <section className="section-padding bg-pr-subtle/10">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold text-white mb-6">
              Sistemele Verificate
            </h2>
            <p className="text-xl text-pr-neutral/80 max-w-3xl mx-auto">
              Verificăm toate sistemele importante ale mașinii tale
            </p>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {systems.map((system, index) => (
                <div key={index} className="flex items-center space-x-3 p-4 bg-pr-subtle/30 rounded-lg">
                  <CheckCircle className="w-6 h-6 text-pr-orange flex-shrink-0" />
                  <span className="text-pr-neutral/80">{system}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section-padding bg-pr-dark">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold text-white mb-6">
              Procesul de Diagnostic
            </h2>
            <p className="text-xl text-pr-neutral/80 max-w-3xl mx-auto">
              Fiecare diagnostic urmează un proces riguros pentru rezultate precise
            </p>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {process.map((step, index) => (
                <div key={index} className="flex items-start space-x-6">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-pr-orange/20 rounded-full flex items-center justify-center">
                      <step.icon className="w-8 h-8 text-pr-orange" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-4 mb-2">
                      <h3 className="text-xl font-heading font-semibold text-white">
                        {step.title}
                      </h3>
                      <span className="px-3 py-1 bg-pr-orange/20 text-pr-orange text-sm rounded-full">
                        Pasul {step.step}
                      </span>
                    </div>
                    <p className="text-pr-neutral/80 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="section-padding bg-pr-subtle/10">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold text-white mb-6">
              Beneficiile Diagnosticului
            </h2>
            <p className="text-xl text-pr-neutral/80 max-w-3xl mx-auto">
              De ce să faci diagnosticul mașinii tale
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card text-center group hover:scale-105 transition-transform duration-300">
              <Shield className="w-12 h-12 text-pr-orange mx-auto mb-4 group-hover:animate-pulse" />
              <h3 className="text-lg font-heading font-semibold text-white mb-3">
                Identificare Probleme
              </h3>
              <p className="text-pr-neutral/70 text-sm">
                Identificăm problemele înainte să devină costisitoare
              </p>
            </div>
            <div className="card text-center group hover:scale-105 transition-transform duration-300">
              <Search className="w-12 h-12 text-pr-turquoise mx-auto mb-4 group-hover:animate-pulse" />
              <h3 className="text-lg font-heading font-semibold text-white mb-3">
                Echipamente Moderne
              </h3>
              <p className="text-pr-neutral/70 text-sm">
                Folosim echipamente de ultimă generație pentru rezultate precise
              </p>
            </div>
            <div className="card text-center group hover:scale-105 transition-transform duration-300">
              <CheckCircle className="w-12 h-12 text-pr-orange mx-auto mb-4 group-hover:animate-pulse" />
              <h3 className="text-lg font-heading font-semibold text-white mb-3">
                Raport Detaliat
              </h3>
              <p className="text-pr-neutral/70 text-sm">
                Primești raport tehnic detaliat cu toate problemele identificate
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-br from-pr-orange/10 to-pr-turquoise/10">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-heading font-bold text-white mb-6">
              Ai Nevoie de Diagnostic?
            </h2>
            <p className="text-xl text-pr-neutral/80 mb-8 max-w-2xl mx-auto">
              Contactează-ne pentru un diagnostic complet și descoperă 
              starea reală a mașinii tale.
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
                Programează Diagnostic
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
