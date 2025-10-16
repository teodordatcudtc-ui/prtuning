import type { Metadata } from 'next'
import Link from 'next/link'
import { Calendar, Clock, ArrowLeft, Wrench, AlertTriangle, CheckCircle } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Ce este EGR și Când Trebuie Curățat? Ghid Complet - PRTuning',
  description: 'Descoperă totul despre sistemul EGR: cum funcționează, când trebuie curățat și cum afectează performanța mașinii tale.',
  keywords: 'EGR sistem, curățare EGR, probleme EGR, reparații EGR, performanță motor',
  openGraph: {
    title: 'Ce este EGR și Când Trebuie Curățat? Ghid Complet',
    description: 'Descoperă totul despre sistemul EGR: cum funcționează, când trebuie curățat.',
  },
}

export default function EGRCleaningPage() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="section-padding hero-bg">
        <div className="container-custom">
          <div className="text-center mb-16">
            <Link 
              href="/blog" 
              className="inline-flex items-center space-x-2 text-pr-orange hover:text-pr-orange/80 mb-6 transition-colors duration-300"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Înapoi la Blog</span>
            </Link>
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">
              Ce este <span className="text-gradient">EGR</span> și Când Trebuie Curățat?
            </h1>
            <p className="text-xl text-pr-neutral/80 max-w-3xl mx-auto mb-8">
              Ghid Complet
            </p>
            <div className="flex items-center justify-center space-x-6 text-pr-neutral/70">
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4" />
                <span>5 ianuarie 2024</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4" />
                <span>7 min citire</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <section className="section-padding bg-pr-dark">
        <div className="container-custom max-w-4xl">
          <div className="prose prose-invert max-w-none">
            <div className="mb-8">
              <p className="text-lg text-pr-neutral/80 leading-relaxed">
                Sistemul EGR (Exhaust Gas Recirculation) este un component important al motoarelor moderne, dar poate cauza probleme de performanță dacă nu este întreținut corespunzător. În acest ghid complet, îți explicăm totul despre EGR și când trebuie curățat.
              </p>
            </div>

            <h2 className="text-3xl font-heading font-bold text-white mb-6">Ce este EGR-ul?</h2>
            <p className="text-pr-neutral/80 mb-6 leading-relaxed">
              EGR-ul recirculă o parte din gazele de evacuare înapoi în motor pentru a reduce emisiile de NOx și a îmbunătăți eficiența combustibilului. Acest sistem este esențial pentru respectarea normelor de emisii, dar poate cauza probleme dacă nu funcționează corect.
            </p>

            <div className="bg-pr-subtle/30 rounded-lg p-6 mb-8">
              <h3 className="text-xl font-heading font-semibold text-pr-orange mb-4">🔧 Cum Funcționează EGR-ul</h3>
              <ol className="list-decimal list-inside text-pr-neutral/80 space-y-2">
                <li><strong>Colectarea gazelor</strong> - EGR-ul colectează gazele de evacuare</li>
                <li><strong>Răcirea gazelor</strong> - Gazele sunt răcite înainte de recirculare</li>
                <li><strong>Amestecarea</strong> - Gazele sunt amestecate cu aerul proaspăt</li>
                <li><strong>Arderea</strong> - Amestecul este ars în camera de ardere</li>
              </ol>
            </div>

            <h2 className="text-3xl font-heading font-bold text-white mb-6">Când Trebuie Curățat EGR-ul?</h2>

            <h3 className="text-2xl font-heading font-semibold text-pr-orange mb-4">Simptomele unei Probleme EGR</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="bg-red-900/20 border border-red-500/30 rounded-lg p-6">
                <h4 className="text-lg font-heading font-semibold text-red-400 mb-4">⚠️ Simptome Vizibile</h4>
                <ul className="list-disc list-inside text-pr-neutral/80 space-y-2">
                  <li>Lampă motor aprinsă pe bord</li>
                  <li>Fum alb la evacuare</li>
                  <li>Motor instabil la ralanti</li>
                  <li>Zgomot neobișnuit</li>
                </ul>
              </div>
              <div className="bg-orange-900/20 border border-orange-500/30 rounded-lg p-6">
                <h4 className="text-lg font-heading font-semibold text-orange-400 mb-4">📊 Simptome de Performanță</h4>
                <ul className="list-disc list-inside text-pr-neutral/80 space-y-2">
                  <li>Putere redusă a motorului</li>
                  <li>Consum combustibil crescut</li>
                  <li>Accelerație lentă</li>
                  <li>Motor oprește neașteptat</li>
                </ul>
              </div>
            </div>

            <h3 className="text-2xl font-heading font-semibold text-pr-orange mb-4">Frecvența Curățării</h3>
            <div className="bg-pr-orange/10 border border-pr-orange/30 rounded-lg p-6 mb-8">
              <h4 className="text-lg font-heading font-semibold text-pr-orange mb-4">📅 Programul Recomandat</h4>
              <ul className="list-disc list-inside text-pr-neutral/80 space-y-2">
                <li><strong>Motoare diesel</strong> - La fiecare 80.000-100.000 km</li>
                <li><strong>Motoare benzina</strong> - La fiecare 100.000-120.000 km</li>
                <li><strong>Conducere urbană intensă</strong> - Mai des (la fiecare 60.000 km)</li>
                <li><strong>Conducere pe distanțe lungi</strong> - Mai rar (la fiecare 120.000 km)</li>
              </ul>
            </div>

            <h2 className="text-3xl font-heading font-bold text-white mb-6">Procesul de Curățare EGR</h2>

            <div className="space-y-6 mb-8">
              <div className="card">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-pr-orange/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-pr-orange font-bold">1</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-heading font-semibold text-white mb-2">Diagnostic EGR</h3>
                    <p className="text-pr-neutral/80">Verificăm starea sistemului EGR și identificăm problema prin scanare coduri eroare și verificare senzori.</p>
                  </div>
                </div>
              </div>

              <div className="card">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-pr-orange/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-pr-orange font-bold">2</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-heading font-semibold text-white mb-2">Demontare EGR</h3>
                    <p className="text-pr-neutral/80">Demontăm EGR-ul complet din motor pentru curățare, verificând și componentele conexe.</p>
                  </div>
                </div>
              </div>

              <div className="card">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-pr-orange/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-pr-orange font-bold">3</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-heading font-semibold text-white mb-2">Curățare Chimică</h3>
                    <p className="text-pr-neutral/80">Aplicăm procedura potrivită pentru rezolvarea problemei folosind produse specializate.</p>
                  </div>
                </div>
              </div>

              <div className="card">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-pr-orange/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-pr-orange font-bold">4</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-heading font-semibold text-white mb-2">Montare și Testare</h3>
                    <p className="text-pr-neutral/80">Montăm EGR-ul înapoi și testăm funcționarea perfectă a sistemului.</p>
                  </div>
                </div>
              </div>
            </div>

            <h2 className="text-3xl font-heading font-bold text-white mb-6">Beneficiile Curățării EGR</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="card text-center group hover:scale-105 transition-transform duration-300">
                <Wrench className="w-12 h-12 text-pr-orange mx-auto mb-4 group-hover:animate-pulse" />
                <h3 className="text-lg font-heading font-semibold text-white mb-2">Performanță Restaurată</h3>
                <p className="text-pr-neutral/80 text-sm">Motorul funcționează la performanța originală</p>
              </div>
              <div className="card text-center group hover:scale-105 transition-transform duration-300">
                <CheckCircle className="w-12 h-12 text-pr-turquoise mx-auto mb-4 group-hover:animate-pulse" />
                <h3 className="text-lg font-heading font-semibold text-white mb-2">Consum Redus</h3>
                <p className="text-pr-neutral/80 text-sm">Eficiența combustibilului se îmbunătățește</p>
              </div>
              <div className="card text-center group hover:scale-105 transition-transform duration-300">
                <AlertTriangle className="w-12 h-12 text-pr-orange mx-auto mb-4 group-hover:animate-pulse" />
                <h3 className="text-lg font-heading font-semibold text-white mb-2">Emisii Reduse</h3>
                <p className="text-pr-neutral/80 text-sm">Respectarea normelor de emisii</p>
              </div>
            </div>

            <h2 className="text-3xl font-heading font-bold text-white mb-6">Prevenirea Problemelor EGR</h2>
            
            <div className="bg-pr-orange/10 border border-pr-orange/30 rounded-lg p-6 mb-8">
              <h3 className="text-xl font-heading font-semibold text-pr-orange mb-4">💡 Sfaturi pentru Prevenire</h3>
              <ul className="list-disc list-inside text-pr-neutral/80 space-y-2">
                <li><strong>Folosește combustibil de calitate</strong> - Reduce formarea depunerilor</li>
                <li><strong>Fă întreținerea regulată</strong> - Verificări periodice ale sistemului</li>
                <li><strong>Evită conducerea prea multă în oraș</strong> - Temperaturile scăzute favorizează depunerile</li>
                <li><strong>Monitorizează indicatorii de pe bord</strong> - Reacționează rapid la probleme</li>
                <li><strong>Condu regulat pe distanțe lungi</strong> - Permite funcționarea optimă a EGR-ului</li>
              </ul>
            </div>

            <h2 className="text-3xl font-heading font-bold text-white mb-6">Costurile Curățării EGR</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="card">
                <h3 className="text-xl font-heading font-semibold text-pr-orange mb-4">Curățare EGR Completă</h3>
                <ul className="list-disc list-inside text-pr-neutral/80 space-y-2">
                  <li>Demontare EGR complet</li>
                  <li>Curățare chimică profesională</li>
                  <li>Verificare integritate</li>
                  <li>Montare și testare</li>
                  <li>Garantie 6 luni</li>
                </ul>
                <div className="mt-4 text-2xl font-bold text-pr-orange">De la 200 RON</div>
              </div>
              <div className="card">
                <h3 className="text-xl font-heading font-semibold text-pr-orange mb-4">Reparații EGR</h3>
                <ul className="list-disc list-inside text-pr-neutral/80 space-y-2">
                  <li>Diagnostic complet EGR</li>
                  <li>Reparații componente</li>
                  <li>Înlocuiri necesare</li>
                  <li>Testare funcționare</li>
                  <li>Garantie 1 an</li>
                </ul>
                <div className="mt-4 text-2xl font-bold text-pr-orange">De la 300 RON</div>
              </div>
            </div>

            <h2 className="text-3xl font-heading font-bold text-white mb-6">Concluzie</h2>
            <p className="text-pr-neutral/80 mb-6 leading-relaxed">
              EGR-ul este esențial pentru performanța și eficiența mașinii. Curățarea regulată previne problemele majore și menține performanța optimă. Este important să monitorizezi simptomele și să reacționezi rapid la probleme pentru a evita daunele costisitoare.
            </p>

            <div className="bg-pr-orange/10 border border-pr-orange/30 rounded-lg p-6">
              <h3 className="text-xl font-heading font-semibold text-pr-orange mb-4">🔧 Sfatul Expertului</h3>
              <p className="text-pr-neutral/80 leading-relaxed">
                Nu încerca să curăți EGR-ul singur. Sistemul este complex și necesită echipamente specializate. Contactează întotdeauna un specialist cu experiență în domeniu pentru curățarea și repararea EGR-ului.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-br from-pr-orange/10 to-pr-turquoise/10">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-heading font-bold text-white mb-6">
              Ai Probleme cu EGR-ul?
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
                href="/servicii/egr" 
                className="btn-secondary text-lg px-8 py-4"
              >
                Vezi Serviciile EGR
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
