import type { Metadata } from 'next'
import Link from 'next/link'
import { Calendar, Clock, ArrowLeft, Settings, AlertTriangle, CheckCircle } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Cum Afectează DPF-ul Performanța Mașinii? Totul despre Sistemul DPF - PRTuning',
  description: 'Află cum funcționează sistemul DPF și cum afectează performanța mașinii tale. Ghid complet cu soluții pentru problemele DPF.',
  keywords: 'DPF performanță, sistem DPF, probleme DPF, regenerare DPF, curățare DPF',
  openGraph: {
    title: 'Cum Afectează DPF-ul Performanța Mașinii? Totul despre Sistemul DPF',
    description: 'Află cum funcționează sistemul DPF și cum afectează performanța mașinii tale.',
  },
}

export default function DPFPerformancePage() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="section-padding hero-bg">
        <div className="container-custom">
          <div className="text-center mb-16">
            <Link 
              href="/blog" 
              className="inline-flex items-center space-x-2 text-pr-turquoise hover:text-pr-turquoise/80 mb-6 transition-colors duration-300"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Înapoi la Blog</span>
            </Link>
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">
              Cum Afectează <span className="text-gradient">DPF-ul</span> Performanța?
            </h1>
            <p className="text-xl text-pr-neutral/80 max-w-3xl mx-auto mb-8">
              Totul despre Sistemul DPF
            </p>
            <div className="flex items-center justify-center space-x-6 text-pr-neutral/70">
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4" />
                <span>10 ianuarie 2024</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4" />
                <span>6 min citire</span>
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
                Sistemul DPF (Diesel Particulate Filter) este un component esențial al motoarelor diesel moderne, dar poate afecta semnificativ performanța mașinii dacă nu funcționează corect. În acest articol, îți explicăm cum funcționează DPF-ul și cum îți poate afecta performanța mașinii.
              </p>
            </div>

            <h2 className="text-3xl font-heading font-bold text-white mb-6">Ce este DPF-ul?</h2>
            <p className="text-pr-neutral/80 mb-6 leading-relaxed">
              DPF-ul este un filtru care reține particulele nocive din gazele de evacuare ale motoarelor diesel. Acesta contribuie la reducerea poluării, dar poate cauza probleme de performanță dacă nu este întreținut corespunzător.
            </p>

            <div className="bg-pr-subtle/30 rounded-lg p-6 mb-8">
              <h3 className="text-xl font-heading font-semibold text-pr-turquoise mb-4">🔧 Cum Funcționează DPF-ul</h3>
              <ol className="list-decimal list-inside text-pr-neutral/80 space-y-2">
                <li>Gazele de evacuare trec prin DPF</li>
                <li>Particulele sunt reținute în filtru</li>
                <li>La temperaturi înalte, particulele se ard</li>
                <li>Gazele curate ies din sistem</li>
              </ol>
            </div>

            <h2 className="text-3xl font-heading font-bold text-white mb-6">Cum Afectează DPF-ul Performanța?</h2>

            <h3 className="text-2xl font-heading font-semibold text-pr-turquoise mb-4">1. Creșterea Consumului de Combustibil</h3>
            <p className="text-pr-neutral/80 mb-6 leading-relaxed">
              Când DPF-ul se înfundă, motorul trebuie să lucreze mai mult pentru a pompa gazele de evacuare prin filtru. Aceasta duce la creșterea consumului de combustibil cu 10-30% în funcție de gradul de înfundare.
            </p>

            <h3 className="text-2xl font-heading font-semibold text-pr-turquoise mb-4">2. Reducerea Puterii</h3>
            <p className="text-pr-neutral/80 mb-6 leading-relaxed">
              Un DPF înfundat poate reduce puterea motorului cu 10-20% din cauza restricției în sistemul de evacuare. Aceasta se manifestă prin accelerație lentă și performanță redusă.
            </p>

            <h3 className="text-2xl font-heading font-semibold text-pr-turquoise mb-4">3. Probleme la Ralanti</h3>
            <p className="text-pr-neutral/80 mb-6 leading-relaxed">
              Motorul poate avea probleme la ralanti sau poate opri din cauza presiunii excesive în sistemul DPF. Aceasta se manifestă prin motor instabil sau oprire neașteptată.
            </p>

            <h3 className="text-2xl font-heading font-semibold text-pr-turquoise mb-4">4. Fum Negru la Evacuare</h3>
            <p className="text-pr-neutral/80 mb-6 leading-relaxed">
              Un DPF defect poate cauza fum negru la evacuare, indicând că particulele nu sunt filtrate corespunzător.
            </p>

            <h2 className="text-3xl font-heading font-bold text-white mb-6">Simptomele unei Probleme DPF</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="bg-red-900/20 border border-red-500/30 rounded-lg p-6">
                <h3 className="text-xl font-heading font-semibold text-red-400 mb-4">⚠️ Simptome Vizibile</h3>
                <ul className="list-disc list-inside text-pr-neutral/80 space-y-2">
                  <li>Lampă DPF aprinsă pe bord</li>
                  <li>Fum negru la evacuare</li>
                  <li>Motor instabil la ralanti</li>
                  <li>Zgomot neobișnuit la evacuare</li>
                </ul>
              </div>
              <div className="bg-orange-900/20 border border-orange-500/30 rounded-lg p-6">
                <h3 className="text-xl font-heading font-semibold text-orange-400 mb-4">📊 Simptome de Performanță</h3>
                <ul className="list-disc list-inside text-pr-neutral/80 space-y-2">
                  <li>Putere redusă a motorului</li>
                  <li>Consum combustibil crescut</li>
                  <li>Accelerație lentă</li>
                  <li>Motor oprește neașteptat</li>
                </ul>
              </div>
            </div>

            <h2 className="text-3xl font-heading font-bold text-white mb-6">Soluții pentru Problemele DPF</h2>

            <div className="space-y-6 mb-8">
              <div className="card">
                <h3 className="text-xl font-heading font-semibold text-pr-turquoise mb-3">1. Regenerare Forțată</h3>
                <p className="text-pr-neutral/80 mb-4">Procedura de regenerare forțată poate rezolva problemele minore ale DPF-ului prin arderea particulelor reținute.</p>
                <ul className="list-disc list-inside text-pr-neutral/80 space-y-1">
                  <li>Durată: 1-2 ore</li>
                  <li>Preț: De la 200 RON</li>
                  <li>Eficacitate: 70-80%</li>
                </ul>
              </div>

              <div className="card">
                <h3 className="text-xl font-heading font-semibold text-pr-turquoise mb-3">2. Curățare Chimică</h3>
                <p className="text-pr-neutral/80 mb-4">Pentru probleme mai serioase, curățarea chimică poate restaura funcționalitatea DPF-ului prin eliminarea depunerilor.</p>
                <ul className="list-disc list-inside text-pr-neutral/80 space-y-1">
                  <li>Durată: 2-3 ore</li>
                  <li>Preț: De la 300 RON</li>
                  <li>Eficacitate: 85-95%</li>
                </ul>
              </div>

              <div className="card">
                <h3 className="text-xl font-heading font-semibold text-pr-turquoise mb-3">3. Înlocuire DPF</h3>
                <p className="text-pr-neutral/80 mb-4">În cazurile extreme, înlocuirea DPF-ului poate fi necesară pentru restaurarea performanței.</p>
                <ul className="list-disc list-inside text-pr-neutral/80 space-y-1">
                  <li>Durată: 4-6 ore</li>
                  <li>Preț: De la 1500 RON</li>
                  <li>Eficacitate: 100%</li>
                </ul>
              </div>
            </div>

            <h2 className="text-3xl font-heading font-bold text-white mb-6">Prevenirea Problemelor DPF</h2>
            
            <div className="bg-pr-turquoise/10 border border-pr-turquoise/30 rounded-lg p-6 mb-8">
              <h3 className="text-xl font-heading font-semibold text-pr-turquoise mb-4">💡 Sfaturi pentru Prevenire</h3>
              <ul className="list-disc list-inside text-pr-neutral/80 space-y-2">
                <li><strong>Condu regulat pe distanțe lungi</strong> - Permite regenerarea naturală</li>
                <li><strong>Evită conducerea prea multă în oraș</strong> - Temperaturile scăzute împiedică regenerarea</li>
                <li><strong>Folosește combustibil de calitate</strong> - Reduce formarea depunerilor</li>
                <li><strong>Fă întreținerea regulată</strong> - Verificări periodice ale sistemului</li>
                <li><strong>Nu ignora lămpile de avertizare</strong> - Reacționează rapid la probleme</li>
              </ul>
            </div>

            <h2 className="text-3xl font-heading font-bold text-white mb-6">Când să Contactezi un Specialist</h2>
            <p className="text-pr-neutral/80 mb-4">Contactează un specialist DPF când observi:</p>
            <ul className="list-disc list-inside text-pr-neutral/80 space-y-2 mb-6">
              <li>Lampă DPF aprinsă pe bord</li>
              <li>Performanță redusă semnificativ</li>
              <li>Consum combustibil crescut</li>
              <li>Fum la evacuare</li>
              <li>Motor instabil</li>
            </ul>

            <h2 className="text-3xl font-heading font-bold text-white mb-6">Concluzie</h2>
            <p className="text-pr-neutral/80 mb-6 leading-relaxed">
              DPF-ul este esențial pentru performanța și eficiența mașinii diesel. Problemele DPF trebuie rezolvate rapid pentru a evita daunele majore la motor și pentru a restaura performanța optimă. Întreținerea regulată și reacția rapidă la probleme sunt cheia pentru un sistem DPF funcțional.
            </p>

            <div className="bg-pr-turquoise/10 border border-pr-turquoise/30 rounded-lg p-6">
              <h3 className="text-xl font-heading font-semibold text-pr-turquoise mb-4">🔧 Sfatul Expertului</h3>
              <p className="text-pr-neutral/80 leading-relaxed">
                Nu încerca să rezolvi singur problemele DPF-ului. Sistemul este complex și necesită echipamente specializate. Contactează întotdeauna un specialist cu experiență în domeniu pentru diagnosticul și repararea DPF-ului.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-br from-pr-turquoise/10 to-pr-orange/10">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-heading font-bold text-white mb-6">
              Ai Probleme cu DPF-ul?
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
                href="/servicii/dpf" 
                className="btn-secondary text-lg px-8 py-4"
              >
                Vezi Serviciile DPF
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
