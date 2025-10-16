import Link from 'next/link'
import { Zap, Settings, Wrench, Droplets, Search } from 'lucide-react'

const services = [
  {
    name: 'Chiptuning Stage 1/2',
    description: 'Optimizare software pentru performanță maximă și eficiență combustibil',
    icon: Zap,
    href: '/servicii/chiptuning',
    features: ['+25% Putere', '+30% Cuplu', '-15% Consum'],
    color: 'from-pr-orange to-orange-600'
  },
  {
    name: 'DPF',
    description: 'Curățare și regenerare sistem DPF pentru performanță optimă',
    icon: Settings,
    href: '/servicii/dpf',
    features: ['Regenerare', 'Curățare', 'Diagnostic'],
    color: 'from-pr-turquoise to-cyan-600'
  },
  {
    name: 'EGR',
    description: 'Servicii complete pentru sistem EGR - curățare și reparații',
    icon: Wrench,
    href: '/servicii/egr',
    features: ['Curățare', 'Reparații', 'Optimizare'],
    color: 'from-pr-orange to-orange-500'
  },
  {
    name: 'AdBlue',
    description: 'Servicii pentru sistem AdBlue - diagnostic și reparații',
    icon: Droplets,
    href: '/servicii/adblue',
    features: ['Diagnostic', 'Reparații', 'Înlocuiri'],
    color: 'from-pr-turquoise to-cyan-500'
  },
  {
    name: 'Diagnoză Auto',
    description: 'Diagnostic complet cu echipamente profesionale de ultimă generație',
    icon: Search,
    href: '/servicii/diagnoza',
    features: ['OBD Scan', 'Testare', 'Raport'],
    color: 'from-pr-orange to-orange-400'
  }
]

export default function ServicesSection() {
  return (
    <section className="section-padding bg-pr-dark">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">
            Serviciile Noastre
          </h2>
          <p className="text-xl text-pr-neutral/80 max-w-3xl mx-auto">
            Oferim servicii complete de tuning auto pentru performanță maximă și fiabilitate
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
          {services.slice(0, 3).map((service, index) => (
            <ServiceCard key={service.name} service={service} index={index} />
          ))}
        </div>
        
        {/* Last 2 services centered */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 justify-items-center max-w-2xl mx-auto mt-8">
          {services.slice(3).map((service, index) => (
            <ServiceCard key={service.name} service={service} index={index + 3} />
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/servicii" className="btn-primary text-lg px-8 py-4">
            Vezi Toate Serviciile
          </Link>
        </div>
      </div>
    </section>
  )
}

function ServiceCard({ service, index }: { service: any, index: number }) {
  return (
    <div className="flip-card group w-full max-w-sm">
      <div className="flip-card-inner">
        {/* Front */}
        <div className="flip-card-front card h-64 flex flex-col items-center justify-center text-center p-6">
          <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${service.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
            <service.icon className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-xl font-heading font-semibold text-white mb-3">
            {service.name}
          </h3>
          <p className="text-pr-neutral/70 text-sm leading-relaxed">
            {service.description}
          </p>
        </div>

        {/* Back */}
        <div className="flip-card-back card h-64 flex flex-col justify-center p-6 bg-gradient-to-br from-pr-subtle to-pr-subtle/50">
          <h3 className="text-xl font-heading font-semibold text-white mb-4">
            {service.name}
          </h3>
          <div className="space-y-2 mb-6">
            {service.features.map((feature: string, idx: number) => (
              <div key={idx} className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-pr-orange rounded-full"></div>
                <span className="text-pr-neutral/80 text-sm">{feature}</span>
              </div>
            ))}
          </div>
          <Link 
            href={service.href}
            className="btn-outline text-sm w-full text-center"
          >
            Află Mai Multe
          </Link>
        </div>
      </div>
    </div>
  )
}
