import type { Metadata } from 'next'
import { Award, Users, Clock, Shield, Target, Zap, Wrench, Settings, CheckCircle } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Despre Noi - PRTuning | Atelier Tuning Auto Popești-Leordeni',
  description: 'Descoperă echipa PRTuning - atelier profesional de tuning auto cu peste 8 ani experiență. Specializați în chiptuning, DPF, EGR, AdBlue și diagnoză auto.',
  keywords: 'despre prtuning, echipa tuning, atelier auto popești-leordeni, experiență chiptuning',
  openGraph: {
    title: 'Despre Noi - PRTuning | Atelier Tuning Auto',
    description: 'Descoperă echipa PRTuning - atelier profesional de tuning auto cu peste 8 ani experiență.',
  },
}

const teamMembers = [
  {
    name: 'Alexandru Popescu',
    role: 'Fondator & Tehnician Principal',
    experience: '10+ ani',
    specialization: 'Chiptuning & Software',
    description: 'Specialist în optimizare software pentru motoare diesel și benzina. Experiență vastă în tuning-ul mașinilor premium.',
    avatar: '/images/team/alexandru.jpg'
  },
  {
    name: 'Cristian Ionescu',
    role: 'Tehnician Specializat',
    experience: '8+ ani',
    specialization: 'DPF & EGR Systems',
    description: 'Expert în sistemele de curățare și regenerare DPF, EGR și AdBlue. Cunoștințe avansate în diagnostic auto.',
    avatar: '/images/team/cristian.jpg'
  },
  {
    name: 'Mihai Radu',
    role: 'Tehnician Diagnostician',
    experience: '6+ ani',
    specialization: 'Diagnostic & Reparații',
    description: 'Specialist în diagnosticul electronic al mașinilor și reparații complexe. Certificări internaționale în domeniu.',
    avatar: '/images/team/mihai.jpg'
  }
]

const values = [
  {
    icon: Target,
    title: 'Precizie',
    description: 'Fiecare intervenție este executată cu atenție la detalii și respectarea standardelor de calitate.'
  },
  {
    icon: Shield,
    title: 'Fiabilitate',
    description: 'Garantăm rezultate durabile și servicii de calitate superioară pentru toate mașinile noastre clienți.'
  },
  {
    icon: Zap,
    title: 'Performanță',
    description: 'Ne concentrăm pe maximizarea performanței mașinii tale prin soluții tehnice avansate.'
  },
  {
    icon: Users,
    title: 'Încredere',
    description: 'Construim relații de lungă durată cu clienții noștri prin transparență și comunicare deschisă.'
  }
]

const stats = [
  { icon: Award, value: '500+', label: 'Mașini Tuning', color: 'text-pr-orange' },
  { icon: Users, value: '8+', label: 'Ani Experiență', color: 'text-pr-turquoise' },
  { icon: Shield, value: '100%', label: 'Satisfacție Client', color: 'text-pr-orange' },
  { icon: Clock, value: '24h', label: 'Suport Tehnic', color: 'text-pr-turquoise' },
]

export default function AboutPage() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="section-padding hero-bg">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-heading font-bold text-white mb-6">
              Despre <span className="text-gradient">PRTuning</span>
            </h1>
            <p className="text-xl text-pr-neutral/80 max-w-3xl mx-auto">
              Atelierul tău de încredere pentru performanță maximă și fiabilitate în tuning auto
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="section-padding bg-pr-dark">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-heading font-bold text-white mb-6">
                Povestea Noastră
              </h2>
              <p className="text-lg text-pr-neutral/80 mb-6 leading-relaxed">
                PRTuning a fost fondat în 2016 cu o viziune simplă: să oferim servicii 
                de tuning auto de calitate superioară pentru pasionații de performanță din România. 
                Cu peste 8 ani de experiență, am devenit unul dintre atelierele de referință 
                în domeniul tuning-ului auto.
              </p>
              <p className="text-pr-neutral/70 mb-8 leading-relaxed">
                Echipa noastră de tehnicieni specializați folosește echipamente de ultimă 
                generație și software-uri profesionale pentru a oferi rezultate de calitate 
                superioară. Fiecare proiect este abordat cu atenție la detalii și respectarea 
                standardelor de siguranță.
              </p>
              <div className="grid grid-cols-2 gap-6">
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
            </div>
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-pr-subtle to-pr-subtle/50 rounded-2xl overflow-hidden">
                <div className="w-full h-full bg-pr-subtle/30 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-24 h-24 mx-auto mb-4 bg-pr-orange/20 rounded-full flex items-center justify-center">
                      <Award className="w-12 h-12 text-pr-orange" />
                    </div>
                    <p className="text-pr-neutral/60 text-sm">
                      Imagine atelier PRTuning<br />
                      (Înlocuiește cu fotografie reală)
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Workshop Gallery */}
      <section className="section-padding bg-pr-subtle/10">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">
              Atelierul <span className="text-gradient">PRTuning</span>
            </h2>
            <p className="text-xl text-pr-neutral/80 max-w-3xl mx-auto">
              Echipamente profesionale și un mediu de lucru modern pentru servicii de calitate superioară
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="aspect-video bg-pr-subtle/30 rounded-xl overflow-hidden group hover:scale-105 transition-transform duration-300">
              <div className="w-full h-full flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-3 bg-pr-orange/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Wrench className="w-8 h-8 text-pr-orange" />
                  </div>
                  <p className="text-pr-neutral/60 text-sm font-medium">Zona de Lucru</p>
                  <p className="text-pr-neutral/40 text-xs">Echipamente profesionale</p>
                </div>
              </div>
            </div>
            <div className="aspect-video bg-pr-subtle/30 rounded-xl overflow-hidden group hover:scale-105 transition-transform duration-300">
              <div className="w-full h-full flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-3 bg-pr-turquoise/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Zap className="w-8 h-8 text-pr-turquoise" />
                  </div>
                  <p className="text-pr-neutral/60 text-sm font-medium">Diagnostic</p>
                  <p className="text-pr-neutral/40 text-xs">Echipamente OBD</p>
                </div>
              </div>
            </div>
            <div className="aspect-video bg-pr-subtle/30 rounded-xl overflow-hidden group hover:scale-105 transition-transform duration-300">
              <div className="w-full h-full flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-3 bg-pr-orange/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Settings className="w-8 h-8 text-pr-orange" />
                  </div>
                  <p className="text-pr-neutral/60 text-sm font-medium">Chiptuning</p>
                  <p className="text-pr-neutral/40 text-xs">Software profesional</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding bg-pr-dark">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold text-white mb-6">
              Valorile Noastre
            </h2>
            <p className="text-xl text-pr-neutral/80 max-w-3xl mx-auto">
              Principiile care ne ghidează în fiecare proiect și relație cu clienții
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="card text-center group hover:scale-105 transition-transform duration-300">
                <div className="w-16 h-16 mx-auto mb-4 bg-pr-orange/20 rounded-full flex items-center justify-center group-hover:bg-pr-orange/30 transition-colors duration-300">
                  <value.icon className="w-8 h-8 text-pr-orange" />
                </div>
                <h3 className="text-xl font-heading font-semibold text-white mb-3">
                  {value.title}
                </h3>
                <p className="text-pr-neutral/70 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section-padding bg-pr-dark">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold text-white mb-6">
              Echipa Noastră
            </h2>
            <p className="text-xl text-pr-neutral/80 max-w-3xl mx-auto">
              Tehnicieni specializați cu experiență vastă în tuning auto și diagnostic
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="card text-center group hover:scale-105 transition-transform duration-300">
                <div className="w-24 h-24 mx-auto mb-4 bg-pr-orange/20 rounded-full flex items-center justify-center group-hover:bg-pr-orange/30 transition-colors duration-300">
                  <span className="text-pr-orange font-bold text-2xl">
                    {member.name.charAt(0)}
                  </span>
                </div>
                <h3 className="text-xl font-heading font-semibold text-white mb-2">
                  {member.name}
                </h3>
                <div className="text-pr-orange font-medium mb-1">
                  {member.role}
                </div>
                <div className="text-pr-turquoise text-sm mb-3">
                  {member.experience} • {member.specialization}
                </div>
                <p className="text-pr-neutral/70 text-sm leading-relaxed">
                  {member.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="section-padding bg-gradient-to-br from-pr-orange/10 to-pr-turquoise/10">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-heading font-bold text-white mb-6">
              Misiunea Noastră
            </h2>
            <p className="text-xl text-pr-neutral/80 mb-8 leading-relaxed">
              Să oferim servicii de tuning auto de calitate superioară, să maximizăm 
              performanța mașinilor clienților noștri și să construim relații de încredere 
              pe termen lung prin profesionalism și rezultate excepționale.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <a 
                href="tel:0768423978" 
                className="btn-primary text-lg px-8 py-4"
              >
                Contactează-ne
              </a>
              <a 
                href="/servicii" 
                className="btn-secondary text-lg px-8 py-4"
              >
                Vezi Serviciile
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
