import type { Metadata } from 'next'
import { Droplets, CheckCircle, Clock, Shield, AlertTriangle, Settings } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Servicii AdBlue - PRTuning | Diagnostic și Reparații AdBlue',
  description: 'Servicii complete AdBlue: diagnostic, curățare injector, verificare pompe. Rezolvă problemele AdBlue cu PRTuning. Contact: 0768423978',
  keywords: 'AdBlue, diagnostic AdBlue, curățare injector AdBlue, sistem AdBlue, popești-leordeni',
  openGraph: {
    title: 'Servicii AdBlue - PRTuning',
    description: 'Servicii complete AdBlue: diagnostic, curățare injector, verificare pompe.',
  },
}

const services = [
  {
    name: 'Diagnostic AdBlue Complet',
    description: 'Diagnostic complet al sistemului AdBlue și componente conexe',
    price: 'De la 100 RON',
    duration: '30-60 min',
    features: [
      'Scanare coduri eroare',
      'Verificare senzori AdBlue',
      'Testare pompe AdBlue',
      'Verificare injector',
      'Raport diagnostic'
    ]
  },
  {
    name: 'Curățare Injector AdBlue',
    description: 'Curățare profesională a injectorului AdBlue cu produse specializate',
    price: 'De la 150 RON',
    duration: '1-2 ore',
    features: [
      'Demontare injector AdBlue',
      'Curățare chimică profesională',
      'Verificare funcționare',
      'Montare și testare',
      'Garantie 6 luni'
    ]
  },
  {
    name: 'Reparații Sistem AdBlue',
    description: 'Reparații și înlocuiri pentru componentele sistemului AdBlue',
    price: 'De la 200 RON',
    duration: '2-3 ore',
    features: [
      'Reparații pompe AdBlue',
      'Înlocuiri senzori',
      'Reparații injector',
      'Testare funcționare',
      'Garantie 1 an'
    ]
  }
]

const symptoms = [
  'Lampă AdBlue aprinsă pe bord',
  'Mesaj "AdBlue low" pe bord',
  'Mașina nu pornește',
  'Putere redusă a motorului',
  'Consum AdBlue crescut',
  'Coduri eroare P20EE, P20F0, P20F1'
]

const process = [
  {
    step: 1,
    title: 'Diagnostic AdBlue',
    description: 'Verificăm starea sistemului AdBlue și identificăm problema',
    icon: Settings
  },
  {
    step: 2,
    title: 'Curățare/Reparații',
    description: 'Aplicăm procedura potrivită pentru rezolvarea problemei',
    icon: Droplets
  },
  {
    step: 3,
    title: 'Testare Sistem',
    description: 'Testăm funcționarea sistemului AdBlue',
    icon: CheckCircle
  },
  {
    step: 4,
    title: 'Verificare Finală',
    description: 'Verificăm că toate sistemele funcționează perfect',
    icon: Shield
  }
]

export default function AdBluePage() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="section-padding hero-bg">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-heading font-bold text-white mb-6">
              Servicii <span className="text-gradient">AdBlue</span>
            </h1>
            <p className="text-xl text-pr-neutral/80 max-w-3xl mx-auto">
              Rezolvă problemele AdBlue cu serviciile noastre profesionale. 
              Diagnostic, curățare injector și reparații complete.
            </p>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section-padding bg-pr-dark">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold text-white mb-6">
              Serviciile Noastre AdBlue
            </h2>
            <p className="text-xl text-pr-neutral/80 max-w-3xl mx-auto">
              Oferim soluții complete pentru toate problemele AdBlue
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="card group hover:scale-105 transition-all duration-300">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-pr-turquoise to-cyan-500 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Droplets className="w-8 h-8 text-white" />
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
                        <CheckCircle className="w-4 h-4 text-pr-turquoise flex-shrink-0" />
                        <span className="text-pr-neutral/80 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center justify-between mb-6 p-4 bg-pr-subtle/30 rounded-lg">
                  <div>
                    <div className="text-xl font-bold text-pr-turquoise">{service.price}</div>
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
                  Programează Serviciul
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Symptoms Section */}
      <section className="section-padding bg-pr-subtle/10">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold text-white mb-6">
              Simptome AdBlue
            </h2>
            <p className="text-xl text-pr-neutral/80 max-w-3xl mx-auto">
              Dacă observi aceste simptome, mașina ta are probleme cu AdBlue
            </p>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {symptoms.map((symptom, index) => (
                <div key={index} className="flex items-center space-x-3 p-4 bg-pr-subtle/30 rounded-lg">
                  <AlertTriangle className="w-6 h-6 text-pr-turquoise flex-shrink-0" />
                  <span className="text-pr-neutral/80">{symptom}</span>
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
              Procesul de Reparație AdBlue
            </h2>
            <p className="text-xl text-pr-neutral/80 max-w-3xl mx-auto">
              Fiecare intervenție urmează un proces riguros pentru rezultate perfecte
            </p>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {process.map((step, index) => (
                <div key={index} className="flex items-start space-x-6">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-pr-turquoise/20 rounded-full flex items-center justify-center">
                      <step.icon className="w-8 h-8 text-pr-turquoise" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-4 mb-2">
                      <h3 className="text-xl font-heading font-semibold text-white">
                        {step.title}
                      </h3>
                      <span className="px-3 py-1 bg-pr-turquoise/20 text-pr-turquoise text-sm rounded-full">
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
              Beneficiile Reparației AdBlue
            </h2>
            <p className="text-xl text-pr-neutral/80 max-w-3xl mx-auto">
              De ce să repari sistemul AdBlue în loc să îl înlocuiești
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card text-center group hover:scale-105 transition-transform duration-300">
              <Shield className="w-12 h-12 text-pr-turquoise mx-auto mb-4 group-hover:animate-pulse" />
              <h3 className="text-lg font-heading font-semibold text-white mb-3">
                Cost Redus
              </h3>
              <p className="text-pr-neutral/70 text-sm">
                Reparația sistemului AdBlue costă mult mai puțin decât înlocuirea
              </p>
            </div>
            <div className="card text-center group hover:scale-105 transition-transform duration-300">
              <Droplets className="w-12 h-12 text-pr-orange mx-auto mb-4 group-hover:animate-pulse" />
              <h3 className="text-lg font-heading font-semibold text-white mb-3">
                Performanță Restaurată
              </h3>
              <p className="text-pr-neutral/70 text-sm">
                Mașina va funcționa la performanța originală
              </p>
            </div>
            <div className="card text-center group hover:scale-105 transition-transform duration-300">
              <CheckCircle className="w-12 h-12 text-pr-turquoise mx-auto mb-4 group-hover:animate-pulse" />
              <h3 className="text-lg font-heading font-semibold text-white mb-3">
                Garantie
              </h3>
              <p className="text-pr-neutral/70 text-sm">
                Oferim garanție pentru toate reparațiile AdBlue
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-br from-pr-turquoise/10 to-pr-orange/10">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-heading font-bold text-white mb-6">
              Ai Probleme cu AdBlue?
            </h2>
            <p className="text-xl text-pr-neutral/80 mb-8 max-w-2xl mx-auto">
              Contactează-ne pentru un diagnostic gratuit și descoperă 
              ce soluție este potrivită pentru mașina ta.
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
