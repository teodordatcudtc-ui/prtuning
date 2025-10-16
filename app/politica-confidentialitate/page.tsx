import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Politica de Confidențialitate - PRTuning',
  description: 'Politica de confidențialitate PRTuning. Află cum protejăm datele tale personale și cum le folosim în conformitate cu GDPR.',
  robots: {
    index: true,
    follow: true,
  },
}

export default function PoliticaConfidentialitatePage() {
  return (
    <div className="pt-20">
      <section className="section-padding hero-bg">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">
              Politica de <span className="text-gradient">Confidențialitate</span>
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
            <h2 className="text-2xl font-heading font-bold text-white mb-4">1. Introducere</h2>
            <p className="text-pr-neutral/80 mb-6 leading-relaxed">
              PRTuning (&ldquo;noi&rdquo;, &ldquo;al nostru&rdquo; sau &ldquo;compania&rdquo;) respectă confidențialitatea și protecția datelor personale ale vizitatorilor site-ului nostru web. Această Politică de Confidențialitate explică cum colectăm, folosim, divulgăm și protejăm informațiile tale personale în conformitate cu Regulamentul General privind Protecția Datelor (GDPR) și legislația română aplicabilă.
            </p>

            <h2 className="text-2xl font-heading font-bold text-white mb-4">2. Informații pe care le colectăm</h2>
            <h3 className="text-xl font-heading font-semibold text-pr-orange mb-3">2.1 Informații pe care ni le furnizezi direct</h3>
            <ul className="list-disc list-inside text-pr-neutral/80 mb-6 space-y-2">
              <li>Numele și prenumele</li>
              <li>Adresa de email</li>
              <li>Numărul de telefon</li>
              <li>Informații despre mașina ta (marca, modelul, anul)</li>
              <li>Mesajele pe care ni le trimiți prin formularul de contact</li>
            </ul>

            <h3 className="text-xl font-heading font-semibold text-pr-orange mb-3">2.2 Informații colectate automat</h3>
            <ul className="list-disc list-inside text-pr-neutral/80 mb-6 space-y-2">
              <li>Adresa IP</li>
              <li>Tipul de browser și versiunea</li>
              <li>Pagina de referință</li>
              <li>Data și ora accesului</li>
              <li>Informații despre dispozitivul folosit</li>
            </ul>

            <h2 className="text-2xl font-heading font-bold text-white mb-4">3. Cum folosim informațiile</h2>
            <p className="text-pr-neutral/80 mb-4">Folosim informațiile tale personale pentru:</p>
            <ul className="list-disc list-inside text-pr-neutral/80 mb-6 space-y-2">
              <li>Răspunderea la solicitările tale de contact</li>
              <li>Furnizarea serviciilor de tuning auto</li>
              <li>Îmbunătățirea site-ului nostru web</li>
              <li>Comunicarea cu tine despre serviciile noastre</li>
              <li>Respectarea obligațiilor legale</li>
            </ul>

            <h2 className="text-2xl font-heading font-bold text-white mb-4">4. Baza legală pentru procesare</h2>
            <p className="text-pr-neutral/80 mb-4">Procesăm datele tale personale pe baza:</p>
            <ul className="list-disc list-inside text-pr-neutral/80 mb-6 space-y-2">
              <li><strong>Consimțământul tău</strong> - pentru comunicări de marketing</li>
              <li><strong>Execuția contractului</strong> - pentru furnizarea serviciilor</li>
              <li><strong>Interesul legitim</strong> - pentru îmbunătățirea serviciilor</li>
              <li><strong>Obligația legală</strong> - pentru respectarea legislației</li>
            </ul>

            <h2 className="text-2xl font-heading font-bold text-white mb-4">5. Partajarea informațiilor</h2>
            <p className="text-pr-neutral/80 mb-4">Nu vindem, nu închiriem și nu partajăm informațiile tale personale cu terțe părți, cu excepția cazurilor:</p>
            <ul className="list-disc list-inside text-pr-neutral/80 mb-6 space-y-2">
              <li>Când ai dat consimțământul explicit</li>
              <li>Pentru respectarea obligațiilor legale</li>
              <li>Pentru protejarea drepturilor noastre sau ale altora</li>
              <li>Cu furnizorii de servicii care ne ajută să operăm afacerea</li>
            </ul>

            <h2 className="text-2xl font-heading font-bold text-white mb-4">6. Securitatea datelor</h2>
            <p className="text-pr-neutral/80 mb-6 leading-relaxed">
              Implementăm măsuri de securitate tehnice și organizaționale adecvate pentru a proteja datele tale personale împotriva accesului neautorizat, modificării, divulgării sau distrugerii. Acestea includ criptarea, controlul accesului și monitorizarea regulată a sistemelor noastre.
            </p>

            <h2 className="text-2xl font-heading font-bold text-white mb-4">7. Drepturile tale</h2>
            <p className="text-pr-neutral/80 mb-4">În conformitate cu GDPR, ai următoarele drepturi:</p>
            <ul className="list-disc list-inside text-pr-neutral/80 mb-6 space-y-2">
              <li><strong>Dreptul de acces</strong> - să știi ce date avem despre tine</li>
              <li><strong>Dreptul la rectificare</strong> - să corectezi datele inexacte</li>
              <li><strong>Dreptul la ștergere</strong> - să ștergi datele tale</li>
              <li><strong>Dreptul la restricționare</strong> - să limitezi procesarea</li>
              <li><strong>Dreptul la portabilitate</strong> - să primești datele într-un format structurat</li>
              <li><strong>Dreptul de opoziție</strong> - să te opui procesării</li>
            </ul>

            <h2 className="text-2xl font-heading font-bold text-white mb-4">8. Cookie-uri</h2>
            <p className="text-pr-neutral/80 mb-4">Site-ul nostru folosește cookie-uri pentru:</p>
            <ul className="list-disc list-inside text-pr-neutral/80 mb-6 space-y-2">
              <li>Funcționarea corectă a site-ului</li>
              <li>Îmbunătățirea experienței utilizatorului</li>
              <li>Analiza traficului web</li>
              <li>Personalizarea conținutului</li>
            </ul>

            <h2 className="text-2xl font-heading font-bold text-white mb-4">9. Păstrarea datelor</h2>
            <p className="text-pr-neutral/80 mb-6 leading-relaxed">
              Păstrăm datele tale personale doar atât timp cât este necesar pentru îndeplinirea scopurilor pentru care au fost colectate sau conform cerințelor legale. În general, datele de contact sunt păstrate timp de 3 ani de la ultima interacțiune.
            </p>

            <h2 className="text-2xl font-heading font-bold text-white mb-4">10. Contact</h2>
            <p className="text-pr-neutral/80 mb-4">Pentru întrebări despre această Politică de Confidențialitate sau pentru a-ți exercita drepturile, poți să ne contactezi:</p>
            <div className="bg-pr-subtle/30 rounded-lg p-6 mb-6">
              <p className="text-pr-neutral/80 mb-2"><strong>PRTuning</strong></p>
              <p className="text-pr-neutral/80 mb-2">Drumul Fermei 123, Popești-Leordeni 077160</p>
              <p className="text-pr-neutral/80 mb-2">Telefon: 0768423978</p>
              <p className="text-pr-neutral/80">Email: contact@prtuning.ro</p>
            </div>

            <h2 className="text-2xl font-heading font-bold text-white mb-4">11. Modificări</h2>
            <p className="text-pr-neutral/80 mb-6 leading-relaxed">
              Ne rezervăm dreptul de a modifica această Politică de Confidențialitate oricând. Modificările vor fi publicate pe această pagină cu data actualizării. Te rugăm să consulți periodic această pagină pentru a fi la curent cu orice modificări.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
