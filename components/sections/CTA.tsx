import { Phone, Calendar, MapPin, Clock } from 'lucide-react'

export default function CTA() {
  return (
    <section className="section-padding bg-gradient-to-br from-pr-orange/10 to-pr-turquoise/10">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">
            Gata să <span className="text-gradient">Maximizezi Performanța</span> Mașinii Tale?
          </h2>
          <p className="text-xl text-pr-neutral/80 mb-12 max-w-2xl mx-auto">
            Contactează-ne astăzi pentru o consultație gratuită și descoperă 
            cum poți îmbunătăți performanța mașinii tale cu serviciile noastre profesionale.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-16">
            <a 
              href="tel:0768423978" 
              className="btn-primary text-lg px-8 py-4 group"
            >
              <Phone className="w-5 h-5 mr-2 group-hover:animate-pulse" />
              Sună Acum: 0768423978
            </a>
            <button className="btn-secondary text-lg px-8 py-4 group">
              <Calendar className="w-5 h-5 mr-2 group-hover:animate-bounce" />
              Programează Consultația
            </button>
          </div>

          {/* Contact Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="card text-center group hover:scale-105 transition-transform duration-300">
              <Phone className="w-8 h-8 text-pr-orange mx-auto mb-4 group-hover:animate-pulse" />
              <h3 className="text-lg font-semibold text-white mb-2">Sună Acum</h3>
              <p className="text-pr-neutral/70 mb-3">Răspundem imediat</p>
              <a 
                href="tel:0768423978" 
                className="text-pr-orange hover:text-pr-orange/80 font-medium"
              >
                0768423978
              </a>
            </div>

            <div className="card text-center group hover:scale-105 transition-transform duration-300">
              <MapPin className="w-8 h-8 text-pr-turquoise mx-auto mb-4 group-hover:animate-bounce" />
              <h3 className="text-lg font-semibold text-white mb-2">Vizitează-ne</h3>
              <p className="text-pr-neutral/70 mb-3">Programare la atelier</p>
              <p className="text-pr-turquoise font-medium text-sm">
                Drumul Fermei 123<br />
                Popești-Leordeni
              </p>
            </div>

            <div className="card text-center group hover:scale-105 transition-transform duration-300">
              <Clock className="w-8 h-8 text-pr-orange mx-auto mb-4 group-hover:animate-pulse" />
              <h3 className="text-lg font-semibold text-white mb-2">Program</h3>
              <p className="text-pr-neutral/70 mb-3">Luni - Vineri</p>
              <p className="text-pr-orange font-medium text-sm">
                09:00 - 18:00<br />
                Sâmbătă: 09:00 - 14:00
              </p>
            </div>
          </div>

          {/* Social Proof */}
          <div className="mt-16 pt-8 border-t border-pr-orange/20">
            <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-8">
              <div className="text-center">
                <div className="text-2xl font-bold text-pr-orange">500+</div>
                <div className="text-sm text-pr-neutral/70">Mașini Tuning</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-pr-turquoise">8+</div>
                <div className="text-sm text-pr-neutral/70">Ani Experiență</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-pr-orange">100%</div>
                <div className="text-sm text-pr-neutral/70">Satisfacție</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-pr-turquoise">24h</div>
                <div className="text-sm text-pr-neutral/70">Suport Tehnic</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
