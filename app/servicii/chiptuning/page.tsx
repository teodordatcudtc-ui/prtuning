import type { Metadata } from 'next'
import { Zap, CheckCircle, Clock, Shield, TrendingUp, Fuel, Gauge } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Chiptuning Stage 1/2 - PRTuning | Optimizare Software Motor',
  description: 'Servicii chiptuning Stage 1 și Stage 2 pentru performanță maximă. Creștere putere 25-45%, cuplu 30-55%, reducere consum 15-20%. Garantie 2 ani.',
  keywords: 'chiptuning, stage 1, stage 2, optimizare software, performanță motor, popești-leordeni',
  openGraph: {
    title: 'Chiptuning Stage 1/2 - PRTuning',
    description: 'Servicii chiptuning Stage 1 și Stage 2 pentru performanță maximă.',
  },
}

const stages = [
  {
    name: 'Stage 1',
    description: 'Optimizare software de bază pentru performanță îmbunătățită',
    improvements: {
      power: '+25%',
      torque: '+30%',
      consumption: '-15%'
    },
    price: 'De la 800 RON',
    duration: '2-3 ore',
    features: [
      'Optimizare parametri motor',
      'Creștere putere și cuplu',
      'Reducere consum combustibil',
      'Păstrare garanție motor',
      'Backup software original',
      'Testare performanță'
    ],
    suitable: [
      'Mașini stock (fără modificări)',
      'Motoare diesel și benzina',
      'Toate mărcile europene',
      'Mașini cu garanție activă'
    ]
  },
  {
    name: 'Stage 2',
    description: 'Optimizare avansată cu modificări hardware pentru performanță maximă',
    improvements: {
      power: '+45%',
      torque: '+55%',
      consumption: '-20%'
    },
    price: 'De la 1200 RON',
    duration: '3-4 ore',
    features: [
      'Optimizare software avansată',
      'Modificări hardware necesare',
      'Creștere putere semnificativă',
      'Reducere consum optimizată',
      'Backup software original',
      'Testare performanță extinsă'
    ],
    suitable: [
      'Mașini cu modificări hardware',
      'Motoare preparate',
      'Pentru performanță maximă',
      'Mașini de curse/competiție'
    ]
  }
]

const process = [
  {
    step: 1,
    title: 'Diagnostic Complet',
    description: 'Verificăm starea mașinii și identificăm potențialul de optimizare',
    icon: Gauge
  },
  {
    step: 2,
    title: 'Backup Software',
    description: 'Salvăm software-ul original pentru siguranță totală',
    icon: Shield
  },
  {
    step: 3,
    title: 'Optimizare Parametri',
    description: 'Modificăm parametrii motorului pentru performanță optimă',
    icon: Zap
  },
  {
    step: 4,
    title: 'Testare Performanță',
    description: 'Verificăm rezultatele și ajustăm finul parametrii',
    icon: TrendingUp
  },
  {
    step: 5,
    title: 'Verificare Finală',
    description: 'Testăm toate sistemele și asigurăm funcționarea perfectă',
    icon: CheckCircle
  }
]

export default function ChiptuningPage() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="section-padding hero-bg">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-heading font-bold text-white mb-6">
              <span className="text-gradient">Chiptuning</span> Stage 1/2
            </h1>
            <p className="text-xl text-pr-neutral/80 max-w-3xl mx-auto">
              Optimizare software pentru performanță maximă și eficiență combustibil. 
              Maximizează potențialul mașinii tale cu serviciile noastre profesionale.
            </p>
          </div>
        </div>
      </section>

      {/* Stages Comparison */}
      <section className="section-padding bg-pr-dark">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold text-white mb-6">
              Alege Stage-ul Potrivit
            </h2>
            <p className="text-xl text-pr-neutral/80 max-w-3xl mx-auto">
              Fiecare stage oferă îmbunătățiri specifice în funcție de nevoile și bugetul tău
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {stages.map((stage, index) => (
              <div key={index} className="card group hover:scale-105 transition-all duration-300">
                <div className="text-center mb-6">
                  <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-r from-pr-orange to-pr-turquoise rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Zap className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-2xl font-heading font-bold text-white mb-2">
                    {stage.name}
                  </h3>
                  <p className="text-pr-neutral/80 mb-4">
                    {stage.description}
                  </p>
                </div>

                {/* Improvements */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-pr-orange mb-1">
                      {stage.improvements.power}
                    </div>
                    <div className="text-sm text-pr-neutral/70">Putere</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-pr-turquoise mb-1">
                      {stage.improvements.torque}
                    </div>
                    <div className="text-sm text-pr-neutral/70">Cuplu</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-pr-orange mb-1">
                      {stage.improvements.consumption}
                    </div>
                    <div className="text-sm text-pr-neutral/70">Consum</div>
                  </div>
                </div>

                {/* Features */}
                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-white mb-3">Ce Include:</h4>
                  <ul className="space-y-2">
                    {stage.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-pr-orange flex-shrink-0" />
                        <span className="text-pr-neutral/80 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Suitable For */}
                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-white mb-3">Potrivit Pentru:</h4>
                  <ul className="space-y-2">
                    {stage.suitable.map((item, idx) => (
                      <li key={idx} className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-pr-turquoise rounded-full flex-shrink-0"></div>
                        <span className="text-pr-neutral/80 text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Price and Duration */}
                <div className="flex items-center justify-between mb-6 p-4 bg-pr-subtle/30 rounded-lg">
                  <div>
                    <div className="text-2xl font-bold text-pr-orange">{stage.price}</div>
                    <div className="text-sm text-pr-neutral/70">Preț</div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-semibold text-white">{stage.duration}</div>
                    <div className="text-sm text-pr-neutral/70">Durată</div>
                  </div>
                </div>

                <a 
                  href="tel:0768423978" 
                  className="btn-primary w-full text-center"
                >
                  Programează {stage.name}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section-padding bg-pr-subtle/10">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold text-white mb-6">
              Procesul de Chiptuning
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
      <section className="section-padding bg-pr-dark">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold text-white mb-6">
              Beneficiile Chiptuning-ului
            </h2>
            <p className="text-xl text-pr-neutral/80 max-w-3xl mx-auto">
              De ce să alegi chiptuning-ul pentru mașina ta
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="card text-center group hover:scale-105 transition-transform duration-300">
              <TrendingUp className="w-12 h-12 text-pr-orange mx-auto mb-4 group-hover:animate-pulse" />
              <h3 className="text-lg font-heading font-semibold text-white mb-3">
                Performanță Îmbunătățită
              </h3>
              <p className="text-pr-neutral/70 text-sm">
                Creștere semnificativă a puterii și cuplului motorului
              </p>
            </div>
            <div className="card text-center group hover:scale-105 transition-transform duration-300">
              <Fuel className="w-12 h-12 text-pr-turquoise mx-auto mb-4 group-hover:animate-pulse" />
              <h3 className="text-lg font-heading font-semibold text-white mb-3">
                Consum Redus
              </h3>
              <p className="text-pr-neutral/70 text-sm">
                Reducere consum combustibil cu 15-20% în condiții normale
              </p>
            </div>
            <div className="card text-center group hover:scale-105 transition-transform duration-300">
              <Shield className="w-12 h-12 text-pr-orange mx-auto mb-4 group-hover:animate-pulse" />
              <h3 className="text-lg font-heading font-semibold text-white mb-3">
                Siguranță Totală
              </h3>
              <p className="text-pr-neutral/70 text-sm">
                Backup software original și garanție completă
              </p>
            </div>
            <div className="card text-center group hover:scale-105 transition-transform duration-300">
              <Clock className="w-12 h-12 text-pr-turquoise mx-auto mb-4 group-hover:animate-pulse" />
              <h3 className="text-lg font-heading font-semibold text-white mb-3">
                Reversibil
              </h3>
              <p className="text-pr-neutral/70 text-sm">
                Poți reveni la setările originale oricând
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
              Gata să Maximizezi Performanța Mașinii?
            </h2>
            <p className="text-xl text-pr-neutral/80 mb-8 max-w-2xl mx-auto">
              Contactează-ne pentru o consultație gratuită și descoperă 
              ce stage de chiptuning este potrivit pentru mașina ta.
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
