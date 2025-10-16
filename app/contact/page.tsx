import type { Metadata } from 'next'
import ContactForm from '@/components/ContactForm'
import { Phone, MapPin, Clock, Mail } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Contact PRTuning | Atelier Tuning Auto Popești-Leordeni',
  description: 'Contactează PRTuning pentru servicii de tuning auto. Adresă: Drumul Fermei 123, Popești-Leordeni. Telefon: 0768423978. Program: L-V 09:00-18:00',
  keywords: 'contact prtuning, atelier tuning popești-leordeni, telefon tuning auto, adresă prtuning',
  openGraph: {
    title: 'Contact PRTuning | Atelier Tuning Auto',
    description: 'Contactează PRTuning pentru servicii de tuning auto. Adresă: Drumul Fermei 123, Popești-Leordeni.',
  },
}

export default function ContactPage() {

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="section-padding hero-bg">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-heading font-bold text-white mb-6">
              <span className="text-gradient">Contact</span>
            </h1>
            <p className="text-xl text-pr-neutral/80 max-w-3xl mx-auto">
              Contactează-ne pentru servicii de tuning auto de calitate superioară. 
              Suntem aici să îți răspundem la toate întrebările.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info & Form */}
      <section className="section-padding bg-pr-dark">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-heading font-bold text-white mb-6">
                  Informații de Contact
                </h2>
                <p className="text-pr-neutral/80 mb-8">
                  Suntem disponibili pentru tine în programul nostru de lucru. 
                  Contactează-ne prin telefon, email sau vizitează-ne la atelier.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <Phone className="w-6 h-6 text-pr-orange mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-1">Telefon</h3>
                    <a 
                      href="tel:0768423978" 
                      className="text-pr-orange hover:text-pr-orange/80 text-lg font-medium"
                    >
                      0768423978
                    </a>
                    <p className="text-pr-neutral/70 text-sm mt-1">
                      Răspundem imediat în programul de lucru
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <MapPin className="w-6 h-6 text-pr-turquoise mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-1">Adresă</h3>
                    <p className="text-pr-neutral/80">
                      Drumul Fermei 123<br />
                      Popești-Leordeni 077160
                    </p>
                    <a 
                      href="https://www.google.com/maps/search/?api=1&query=Drumul+Fermei+123+Popești-Leordeni"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-pr-turquoise hover:text-pr-turquoise/80 text-sm mt-1 inline-block"
                    >
                      Vezi pe hartă →
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <Clock className="w-6 h-6 text-pr-orange mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-1">Program</h3>
                    <div className="text-pr-neutral/80 space-y-1">
                      <p>Luni - Vineri: 09:00 - 18:00</p>
                      <p>Sâmbătă: 09:00 - 14:00</p>
                      <p>Duminică: Închis</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <Mail className="w-6 h-6 text-pr-turquoise mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-1">Email</h3>
                    <a 
                      href="mailto:contact@prtuning.ro" 
                      className="text-pr-turquoise hover:text-pr-turquoise/80"
                    >
                      contact@prtuning.ro
                    </a>
                    <p className="text-pr-neutral/70 text-sm mt-1">
                      Răspundem în maximum 24 de ore
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="pt-6 border-t border-pr-orange/20">
                <h3 className="text-lg font-semibold text-white mb-4">Urmărește-ne</h3>
                <div className="flex space-x-4">
                  <a 
                    href="https://www.tiktok.com/@powerbypr" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-pr-orange/20 hover:bg-pr-orange/30 rounded-full flex items-center justify-center transition-colors duration-300"
                  >
                    <svg className="w-6 h-6 text-pr-orange" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <ContactForm />
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="section-padding bg-pr-subtle/10">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-heading font-bold text-white mb-6">
              Locația Noastră
            </h2>
            <p className="text-pr-neutral/80 max-w-2xl mx-auto">
              Ne găsești în Popești-Leordeni, la doar câțiva kilometri de București. 
              Parcare gratuită disponibilă.
            </p>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="aspect-video rounded-2xl overflow-hidden bg-pr-subtle/30">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d11410.815269749246!2d26.1499935777588!3d44.3571352727096!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40b1fd3e328419fd%3A0x847f25730023765e!2sPRTuning%20-%20Chiptuning%20Stage%201%2F2%20DPF%20EGR%20AdBlue%20Diagnoz%C4%83%20Auto!5e0!3m2!1sen!2sro!4v1760614210082!5m2!1sen!2sro" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-br from-pr-orange/10 to-pr-turquoise/10">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-heading font-bold text-white mb-6">
              Gata să Începi Transformarea?
            </h2>
            <p className="text-xl text-pr-neutral/80 mb-8 max-w-2xl mx-auto">
              Contactează-ne astăzi pentru o consultație gratuită și descoperă 
              cum poți îmbunătăți performanța mașinii tale.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <a 
                href="tel:0768423978" 
                className="btn-primary text-lg px-8 py-4"
              >
                Sună Acum: 0768423978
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
