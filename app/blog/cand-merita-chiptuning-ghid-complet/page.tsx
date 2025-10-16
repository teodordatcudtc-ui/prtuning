import type { Metadata } from 'next'
import Link from 'next/link'
import { Calendar, Clock, ArrowLeft, Zap, TrendingUp, Fuel, Shield } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Când Merită Chiptuning-ul? Ghid Complet pentru Începători - PRTuning',
  description: 'Descoperă când este momentul potrivit să faci chiptuning la mașina ta și ce beneficii poți obține. Ghid complet cu toate detaliile importante despre chiptuning.',
  keywords: 'cand merita chiptuning, ghid chiptuning, chiptuning incepatori, performanță motor, consum combustibil',
  openGraph: {
    title: 'Când Merită Chiptuning-ul? Ghid Complet pentru Începători',
    description: 'Descoperă când este momentul potrivit să faci chiptuning la mașina ta și ce beneficii poți obține.',
  },
}

export default function ChiptuningGuidePage() {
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
              Când Merită <span className="text-gradient">Chiptuning-ul</span>?
            </h1>
            <p className="text-xl text-pr-neutral/80 max-w-3xl mx-auto mb-8">
              Ghid Complet pentru Începători
            </p>
            <div className="flex items-center justify-center space-x-6 text-pr-neutral/70">
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4" />
                <span>15 ianuarie 2024</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4" />
                <span>8 min citire</span>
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
                Chiptuning-ul este una dintre cele mai populare modificări pe care le poți face la mașina ta pentru a îmbunătăți performanța. Dar când merită să investești în această modificare? În acest ghid complet, îți explicăm totul despre chiptuning și când este momentul potrivit să faci această investiție.
              </p>
            </div>

            <h2 className="text-3xl font-heading font-bold text-white mb-6">Ce este Chiptuning-ul?</h2>
            <p className="text-pr-neutral/80 mb-6 leading-relaxed">
              Chiptuning-ul presupune modificarea software-ului motorului pentru a optimiza parametrii de funcționare. Aceasta poate duce la creșterea puterii, cuplului și eficienței combustibilului prin ajustarea fină a setărilor motorului.
            </p>

            <div className="bg-pr-subtle/30 rounded-lg p-6 mb-8">
              <h3 className="text-xl font-heading font-semibold text-pr-orange mb-4">💡 Fapte Importante</h3>
              <ul className="list-disc list-inside text-pr-neutral/80 space-y-2">
                <li>Chiptuning-ul nu modifică fizic motorul</li>
                <li>Se bazează pe optimizarea software-ului existent</li>
                <li>Poate fi reversibil în majoritatea cazurilor</li>
                <li>Rezultatele variază în funcție de motor</li>
              </ul>
            </div>

            <h2 className="text-3xl font-heading font-bold text-white mb-6">Când Merită Chiptuning-ul?</h2>

            <h3 className="text-2xl font-heading font-semibold text-pr-orange mb-4">1. Mașina ta are potențial neexploatat</h3>
            <p className="text-pr-neutral/80 mb-6 leading-relaxed">
              Majoritatea producătorilor auto limitează performanța motorului din motive de siguranță și conformitate cu normele de emisii. Chiptuning-ul poate debloca acest potențial ascuns, oferind performanță superioară fără modificări hardware majore.
            </p>

            <h3 className="text-2xl font-heading font-semibold text-pr-orange mb-4">2. Vrei să îmbunătățești performanța fără modificări hardware majore</h3>
            <p className="text-pr-neutral/80 mb-6 leading-relaxed">
              Chiptuning-ul Stage 1 nu necesită modificări hardware, fiind o soluție ideală pentru cei care vor performanță îmbunătățită fără investiții mari în componente fizice.
            </p>

            <h3 className="text-2xl font-heading font-semibold text-pr-orange mb-4">3. Consumul de combustibil este prea mare</h3>
            <p className="text-pr-neutral/80 mb-6 leading-relaxed">
              Un chiptuning bine făcut poate reduce consumul de combustibil cu 10-20% în condiții normale de conducere, oferind economii semnificative pe termen lung.
            </p>

            <h3 className="text-2xl font-heading font-semibold text-pr-orange mb-4">4. Vrei o experiență de conducere îmbunătățită</h3>
            <p className="text-pr-neutral/80 mb-6 leading-relaxed">
              Chiptuning-ul poate îmbunătăți răspunsul motorului, accelerația și experiența generală de conducere, făcând mașina mai plăcută de condus.
            </p>

            <h2 className="text-3xl font-heading font-bold text-white mb-6">Beneficiile Chiptuning-ului</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="card text-center group hover:scale-105 transition-transform duration-300">
                <Zap className="w-12 h-12 text-pr-orange mx-auto mb-4 group-hover:animate-pulse" />
                <h4 className="text-lg font-heading font-semibold text-white mb-2">Creștere Putere</h4>
                <p className="text-pr-neutral/80 text-sm">20-40% în funcție de motor</p>
              </div>
              <div className="card text-center group hover:scale-105 transition-transform duration-300">
                <TrendingUp className="w-12 h-12 text-pr-turquoise mx-auto mb-4 group-hover:animate-pulse" />
                <h4 className="text-lg font-heading font-semibold text-white mb-2">Creștere Cuplu</h4>
                <p className="text-pr-neutral/80 text-sm">25-50% pentru accelerație mai bună</p>
              </div>
              <div className="card text-center group hover:scale-105 transition-transform duration-300">
                <Fuel className="w-12 h-12 text-pr-orange mx-auto mb-4 group-hover:animate-pulse" />
                <h4 className="text-lg font-heading font-semibold text-white mb-2">Reducere Consum</h4>
                <p className="text-pr-neutral/80 text-sm">10-20% în condiții normale</p>
              </div>
            </div>

            <h2 className="text-3xl font-heading font-bold text-white mb-6">Când NU Merită Chiptuning-ul</h2>

            <div className="bg-red-900/20 border border-red-500/30 rounded-lg p-6 mb-8">
              <h3 className="text-xl font-heading font-semibold text-red-400 mb-4">⚠️ Situații în care NU recomandăm chiptuning-ul:</h3>
              <ul className="list-disc list-inside text-pr-neutral/80 space-y-2">
                <li>Mașina are probleme mecanice existente</li>
                <li>Motorul este foarte uzat sau cu probleme</li>
                <li>Vrei să păstrezi garanția producătorului</li>
                <li>Nu ai bugetul pentru întreținerea corespunzătoare</li>
                <li>Mașina este foarte veche și nu justifică investiția</li>
              </ul>
            </div>

            <h2 className="text-3xl font-heading font-bold text-white mb-6">Tipuri de Chiptuning</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="card">
                <h3 className="text-xl font-heading font-semibold text-white mb-4">Stage 1</h3>
                <ul className="list-disc list-inside text-pr-neutral/80 space-y-2 mb-4">
                  <li>Optimizare software de bază</li>
                  <li>Nu necesită modificări hardware</li>
                  <li>Creștere putere: 20-30%</li>
                  <li>Preț: De la 800 RON</li>
                  <li>Durată: 2-3 ore</li>
                </ul>
                <div className="text-pr-orange font-medium">Recomandat pentru începători</div>
              </div>
              <div className="card">
                <h3 className="text-xl font-heading font-semibold text-white mb-4">Stage 2</h3>
                <ul className="list-disc list-inside text-pr-neutral/80 space-y-2 mb-4">
                  <li>Optimizare avansată + hardware</li>
                  <li>Necesită modificări hardware</li>
                  <li>Creștere putere: 35-50%</li>
                  <li>Preț: De la 1200 RON</li>
                  <li>Durată: 4-6 ore</li>
                </ul>
                <div className="text-pr-turquoise font-medium">Pentru performanță maximă</div>
              </div>
            </div>

            <h2 className="text-3xl font-heading font-bold text-white mb-6">Cum Alegi Atelierul Potrivit</h2>
            <p className="text-pr-neutral/80 mb-4">Alegerea atelierului potrivit este crucială pentru succesul chiptuning-ului:</p>
            <ul className="list-disc list-inside text-pr-neutral/80 space-y-2 mb-6">
              <li><strong>Experiență</strong> - Caută ateliere cu experiență în domeniu</li>
              <li><strong>Echipamente</strong> - Verifică că folosesc software-uri profesionale</li>
              <li><strong>Garanție</strong> - Asigură-te că oferă garanție pentru serviciu</li>
              <li><strong>Backup</strong> - Verifică că salvează software-ul original</li>
              <li><strong>Testare</strong> - Caută ateliere care testează rezultatele</li>
            </ul>

            <h2 className="text-3xl font-heading font-bold text-white mb-6">Concluzie</h2>
            <p className="text-pr-neutral/80 mb-6 leading-relaxed">
              Chiptuning-ul merită dacă mașina ta este în stare bună și vrei să îmbunătățești performanța. Este important să alegi un atelier de încredere cu experiență în domeniu și să înțelegi că investiția trebuie să fie justificată de nevoile tale și de starea mașinii.
            </p>

            <div className="bg-pr-orange/10 border border-pr-orange/30 rounded-lg p-6">
              <h3 className="text-xl font-heading font-semibold text-pr-orange mb-4">💡 Sfatul Expertului</h3>
              <p className="text-pr-neutral/80 leading-relaxed">
                Începe întotdeauna cu un diagnostic complet al mașinii înainte de chiptuning. Un atelier serios va verifica starea motorului și va recomanda ce tip de chiptuning este potrivit pentru mașina ta.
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
              Gata să Începi Chiptuning-ul?
            </h2>
            <p className="text-xl text-pr-neutral/80 mb-8 max-w-2xl mx-auto">
              Contactează-ne pentru un diagnostic gratuit și descoperă 
              ce tip de chiptuning este potrivit pentru mașina ta.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <a 
                href="tel:0768423978" 
                className="btn-primary text-lg px-8 py-4"
              >
                Sună Acum: 0768423978
              </a>
              <a 
                href="/servicii/chiptuning" 
                className="btn-secondary text-lg px-8 py-4"
              >
                Vezi Serviciile Chiptuning
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
