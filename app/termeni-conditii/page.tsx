import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Termeni și Condiții - PRTuning',
  description: 'Termeni și condiții de utilizare servicii PRTuning. Află regulile și condițiile pentru serviciile noastre de tuning auto.',
  robots: {
    index: true,
    follow: true,
  },
}

export default function TermeniConditiiPage() {
  return (
    <div className="pt-20">
      <section className="section-padding hero-bg">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">
              Termeni și <span className="text-gradient">Condiții</span>
            </h1>
            <p className="text-xl text-pr-neutral/80 max-w-3xl mx-auto">
              Ultima actualizare: 15 ianuarie 2024
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-pr-dark">
        <div className="container-custom max-w-4xl">
          <div className="prose prose-invert max-w-none">
            <h2 className="text-2xl font-heading font-bold text-white mb-4">1. Informații Generale</h2>
            <p className="text-pr-neutral/80 mb-6 leading-relaxed">
              Acești Termeni și Condiții (&ldquo;Termenii&rdquo;) reglementează utilizarea serviciilor oferite de PRTuning (&ldquo;Compania&rdquo;, &ldquo;noi&rdquo;, &ldquo;al nostru&rdquo;) și accesul la site-ul nostru web. Prin utilizarea serviciilor noastre, accepti acești termeni în totalitate.
            </p>

            <h2 className="text-2xl font-heading font-bold text-white mb-4">2. Serviciile Noastre</h2>
            <p className="text-pr-neutral/80 mb-4">PRTuning oferă următoarele servicii:</p>
            <ul className="list-disc list-inside text-pr-neutral/80 mb-6 space-y-2">
              <li>Chiptuning Stage 1 și Stage 2</li>
              <li>Servicii DPF (regenerare, curățare, reparații)</li>
              <li>Servicii EGR (curățare, reparații, înlocuiri)</li>
              <li>Servicii AdBlue (diagnostic, curățare, reparații)</li>
              <li>Diagnostic auto complet</li>
              <li>Consultanță tehnică</li>
            </ul>

            <h2 className="text-2xl font-heading font-bold text-white mb-4">3. Rezervări și Programări</h2>
            <h3 className="text-xl font-heading font-semibold text-pr-orange mb-3">3.1 Programarea serviciilor</h3>
            <ul className="list-disc list-inside text-pr-neutral/80 mb-6 space-y-2">
              <li>Toate serviciile se realizează doar cu programare prealabilă</li>
              <li>Programarea se poate face prin telefon, email sau formularul de contact</li>
              <li>Ne rezervăm dreptul de a modifica programarea în caz de forță majoră</li>
              <li>Anularea programării trebuie făcută cu cel puțin 24 de ore înainte</li>
            </ul>

            <h3 className="text-xl font-heading font-semibold text-pr-orange mb-3">3.2 Disponibilitatea serviciilor</h3>
            <p className="text-pr-neutral/80 mb-6 leading-relaxed">
              Serviciile sunt disponibile în programul de lucru: Luni-Vineri 09:00-18:00, Sâmbătă 09:00-14:00. 
              Duminică atelierul este închis. Disponibilitatea poate varia în funcție de complexitatea serviciului solicitat.
            </p>

            <h2 className="text-2xl font-heading font-bold text-white mb-4">4. Prețuri și Plata</h2>
            <h3 className="text-xl font-heading font-semibold text-pr-orange mb-3">4.1 Prețurile serviciilor</h3>
            <ul className="list-disc list-inside text-pr-neutral/80 mb-6 space-y-2">
              <li>Prețurile sunt afișate în RON și includ TVA-ul</li>
              <li>Prețurile pot varia în funcție de complexitatea intervenției</li>
              <li>Oferim deviz gratuit pentru toate serviciile</li>
              <li>Prețurile pot fi modificate fără notificare prealabilă</li>
            </ul>

            <h3 className="text-xl font-heading font-semibold text-pr-orange mb-3">4.2 Modalități de plată</h3>
            <ul className="list-disc list-inside text-pr-neutral/80 mb-6 space-y-2">
              <li>Numerar</li>
              <li>Card bancar</li>
              <li>Transfer bancar</li>
              <li>Plata se efectuează la finalizarea serviciului</li>
            </ul>

            <h2 className="text-2xl font-heading font-bold text-white mb-4">5. Garanții</h2>
            <h3 className="text-xl font-heading font-semibold text-pr-orange mb-3">5.1 Garanția serviciilor</h3>
            <ul className="list-disc list-inside text-pr-neutral/80 mb-6 space-y-2">
              <li>Chiptuning: 2 ani garanție</li>
              <li>DPF: 1 an garanție</li>
              <li>EGR: 6 luni garanție</li>
              <li>AdBlue: 6 luni garanție</li>
              <li>Diagnostic: 30 zile garanție</li>
            </ul>

            <h3 className="text-xl font-heading font-semibold text-pr-orange mb-3">5.2 Condiții de garanție</h3>
            <ul className="list-disc list-inside text-pr-neutral/80 mb-6 space-y-2">
              <li>Garanția acoperă doar defectele de execuție</li>
              <li>Nu acoperă daunele cauzate de utilizare necorespunzătoare</li>
              <li>Nu acoperă daunele cauzate de modificări ulterioare</li>
              <li>Garanția se anulează în cazul intervențiilor la alte ateliere</li>
            </ul>

            <h2 className="text-2xl font-heading font-bold text-white mb-4">6. Responsabilități</h2>
            <h3 className="text-xl font-heading font-semibold text-pr-orange mb-3">6.1 Responsabilitățile noastre</h3>
            <ul className="list-disc list-inside text-pr-neutral/80 mb-6 space-y-2">
              <li>Executarea serviciilor conform standardelor de calitate</li>
              <li>Folosirea echipamentelor și pieselor de calitate</li>
              <li>Respectarea termenelor de execuție</li>
              <li>Păstrarea confidențialității datelor clienților</li>
            </ul>

            <h3 className="text-xl font-heading font-semibold text-pr-orange mb-3">6.2 Responsabilitățile clientului</h3>
            <ul className="list-disc list-inside text-pr-neutral/80 mb-6 space-y-2">
              <li>Furnizarea informațiilor corecte despre mașină</li>
              <li>Informarea despre problemele existente</li>
              <li>Plata serviciilor la termen</li>
              <li>Respectarea instrucțiunilor de utilizare</li>
            </ul>

            <h2 className="text-2xl font-heading font-bold text-white mb-4">7. Limitarea Răspunderii</h2>
            <p className="text-pr-neutral/80 mb-6 leading-relaxed">
              PRTuning nu poate fi tras la răspundere pentru daunele indirecte, consecințiale sau punitive rezultate din utilizarea serviciilor noastre. Răspunderea noastră este limitată la valoarea serviciului prestat.
            </p>

            <h2 className="text-2xl font-heading font-bold text-white mb-4">8. Proprietatea Intelectuală</h2>
            <p className="text-pr-neutral/80 mb-6 leading-relaxed">
              Toate drepturile de proprietate intelectuală asupra site-ului web, conținutului și serviciilor noastre aparțin PRTuning. Nu ai dreptul de a reproduce, distribui sau modifica conținutul fără acordul nostru scris.
            </p>

            <h2 className="text-2xl font-heading font-bold text-white mb-4">9. Forța Majoră</h2>
            <p className="text-pr-neutral/80 mb-6 leading-relaxed">
              Nu vom fi responsabili pentru întârzieri sau neîndeplinirea obligațiilor cauzate de evenimente de forță majoră, incluzând dar nelimitându-se la: cutremure, inundații, războaie, greve, panne de curent, restricții guvernamentale.
            </p>

            <h2 className="text-2xl font-heading font-bold text-white mb-4">10. Legea Aplicabilă</h2>
            <p className="text-pr-neutral/80 mb-6 leading-relaxed">
              Acești termeni sunt guvernați de legea română. Orice dispută va fi rezolvată de instanțele competente din România.
            </p>

            <h2 className="text-2xl font-heading font-bold text-white mb-4">11. Modificări</h2>
            <p className="text-pr-neutral/80 mb-6 leading-relaxed">
              Ne rezervăm dreptul de a modifica acești termeni oricând. Modificările vor fi publicate pe site-ul nostru web și vor intra în vigoare imediat după publicare.
            </p>

            <h2 className="text-2xl font-heading font-bold text-white mb-4">12. Contact</h2>
            <p className="text-pr-neutral/80 mb-4">Pentru întrebări despre acești termeni, poți să ne contactezi:</p>
            <div className="bg-pr-subtle/30 rounded-lg p-6 mb-6">
              <p className="text-pr-neutral/80 mb-2"><strong>PRTuning</strong></p>
              <p className="text-pr-neutral/80 mb-2">Drumul Fermei 123, Popești-Leordeni 077160</p>
              <p className="text-pr-neutral/80 mb-2">Telefon: 0768423978</p>
              <p className="text-pr-neutral/80">Email: contact@prtuning.ro</p>
            </div>

            <p className="text-pr-neutral/80 text-sm italic">
              Prin utilizarea serviciilor noastre, confirmi că ai citit, înțeles și accepti acești termeni și condiții.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
