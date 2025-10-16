import type { Metadata } from 'next'
import Link from 'next/link'
import { Calendar, Clock, ArrowRight, Zap, Settings, Wrench } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Blog PRTuning | Articole despre Tuning Auto și Performanță',
  description: 'Descoperă cele mai recente articole despre tuning auto, performanță motor, DPF, EGR și AdBlue. Ghiduri utile și sfaturi de la experții PRTuning.',
  keywords: 'blog tuning, articole tuning auto, performanță motor, DPF, EGR, AdBlue, ghiduri tuning',
  openGraph: {
    title: 'Blog PRTuning | Articole despre Tuning Auto',
    description: 'Descoperă cele mai recente articole despre tuning auto și performanță motor.',
  },
}

const blogPosts = [
  {
    id: 1,
    title: 'Când Merită Chiptuning-ul? Ghid Complet pentru Începători',
    slug: 'cand-merita-chiptuning-ghid-complet',
    excerpt: 'Descoperă când este momentul potrivit să faci chiptuning la mașina ta și ce beneficii poți obține. Ghid complet cu toate detaliile importante.',
    content: `Chiptuning-ul este una dintre cele mai populare modificări pe care le poți face la mașina ta pentru a îmbunătăți performanța. Dar când merită să investești în această modificare?

## Ce este Chiptuning-ul?

Chiptuning-ul presupune modificarea software-ului motorului pentru a optimiza parametrii de funcționare. Aceasta poate duce la creșterea puterii, cuplului și eficienței combustibilului.

## Când Merită Chiptuning-ul?

### 1. Mașina ta are potențial neexploatat
Majoritatea producătorilor auto limitează performanța motorului din motive de siguranță și conformitate cu normele de emisii. Chiptuning-ul poate debloca acest potențial ascuns.

### 2. Vrei să îmbunătățești performanța fără modificări hardware majore
Chiptuning-ul Stage 1 nu necesită modificări hardware, fiind o soluție ideală pentru cei care vor performanță îmbunătățită fără investiții mari.

### 3. Consumul de combustibil este prea mare
Un chiptuning bine făcut poate reduce consumul de combustibil cu 10-20% în condiții normale de conducere.

## Beneficiile Chiptuning-ului

- **Creștere putere**: 20-40% în funcție de motor
- **Creștere cuplu**: 25-50% pentru o accelerație mai bună
- **Reducere consum**: 10-20% în condiții normale
- **Îmbunătățire răspuns**: Motorul răspunde mai rapid la comandă

## Când NU Merită Chiptuning-ul

- Mașina are probleme mecanice existente
- Motorul este foarte uzat
- Vrei să păstrezi garanția producătorului
- Nu ai bugetul pentru întreținerea corespunzătoare

## Concluzie

Chiptuning-ul merită dacă mașina ta este în stare bună și vrei să îmbunătățești performanța. Este important să alegi un atelier de încredere cu experiență în domeniu.`,
    author: 'Echipa PRTuning',
    publishedAt: '2024-01-15',
    readTime: '8 min',
    category: 'Chiptuning',
    tags: ['chiptuning', 'performanță', 'ghid', 'începători'],
    image: '/images/blog/chiptuning-guide.jpg',
    featured: true
  },
  {
    id: 2,
    title: 'Cum Afectează DPF-ul Performanța Mașinii? Totul despre Sistemul DPF',
    slug: 'cum-afecteaza-dpf-performanta-masinii',
    excerpt: 'Află cum funcționează sistemul DPF și cum afectează performanța mașinii tale. Ghid complet cu soluții pentru problemele DPF.',
    content: `Sistemul DPF (Diesel Particulate Filter) este un component esențial al motoarelor diesel moderne, dar poate afecta semnificativ performanța mașinii dacă nu funcționează corect.

## Ce este DPF-ul?

DPF-ul este un filtru care reține particulele nocive din gazele de evacuare ale motoarelor diesel. Acesta contribuie la reducerea poluării, dar poate cauza probleme de performanță.

## Cum Afectează DPF-ul Performanța?

### 1. Creșterea Consumului de Combustibil
Când DPF-ul se înfundă, motorul trebuie să lucreze mai mult pentru a pompa gazele de evacuare, ceea ce duce la creșterea consumului.

### 2. Reducerea Puterii
Un DPF înfundat poate reduce puterea motorului cu 10-20% din cauza restricției în sistemul de evacuare.

### 3. Probleme la Ralanti
Motorul poate avea probleme la ralanti sau poate opri din cauza presiunii excesive în sistemul DPF.

## Simptomele unei Probleme DPF

- Lampă DPF aprinsă pe bord
- Putere redusă a motorului
- Consum combustibil crescut
- Fum negru la evacuare
- Motor instabil la ralanti

## Soluții pentru Problemele DPF

### 1. Regenerare Forțată
Procedura de regenerare forțată poate rezolva problemele minore ale DPF-ului.

### 2. Curățare Chimică
Pentru probleme mai serioase, curățarea chimică poate restaura funcționalitatea DPF-ului.

### 3. Înlocuire DPF
În cazurile extreme, înlocuirea DPF-ului poate fi necesară.

## Prevenirea Problemelor DPF

- Condu regulat pe distanțe lungi
- Evită conducerea prea multă în oraș
- Folosește combustibil de calitate
- Fă întreținerea regulată

## Concluzie

DPF-ul este esențial pentru performanța și eficiența mașinii diesel. Problemele DPF trebuie rezolvate rapid pentru a evita daunele majore la motor.`,
    author: 'Echipa PRTuning',
    publishedAt: '2024-01-10',
    readTime: '6 min',
    category: 'DPF',
    tags: ['DPF', 'diesel', 'performanță', 'probleme'],
    image: '/images/blog/dpf-performance.jpg',
    featured: false
  },
  {
    id: 3,
    title: 'Ce este EGR și Când Trebuie Curățat? Ghid Complet',
    slug: 'ce-este-egr-cand-trebuie-curatat',
    excerpt: 'Descoperă totul despre sistemul EGR: cum funcționează, când trebuie curățat și cum afectează performanța mașinii tale.',
    content: `Sistemul EGR (Exhaust Gas Recirculation) este un component important al motoarelor moderne, dar poate cauza probleme de performanță dacă nu este întreținut corespunzător.

## Ce este EGR-ul?

EGR-ul recirculă o parte din gazele de evacuare înapoi în motor pentru a reduce emisiile de NOx și a îmbunătăți eficiența combustibilului.

## Cum Funcționează EGR-ul?

1. **Colectarea gazelor**: EGR-ul colectează gazele de evacuare
2. **Răcirea gazelor**: Gazele sunt răcite înainte de recirculare
3. **Amestecarea**: Gazele sunt amestecate cu aerul proaspăt
4. **Arderea**: Amestecul este ars în camera de ardere

## Când Trebuie Curățat EGR-ul?

### Simptomele unei Probleme EGR

- Lampă motor aprinsă pe bord
- Putere redusă a motorului
- Consum combustibil crescut
- Fum alb la evacuare
- Motor instabil la ralanti
- Coduri eroare P0401, P0402, P0403

### Frecvența Curățării

- **Motoare diesel**: La fiecare 80.000-100.000 km
- **Motoare benzina**: La fiecare 100.000-120.000 km
- **Conducere urbană intensă**: Mai des

## Procesul de Curățare EGR

### 1. Demontarea EGR-ului
EGR-ul este demontat complet din motor pentru curățare.

### 2. Curățarea Chimică
Se folosesc produse specializate pentru a elimina depunerile.

### 3. Verificarea Componentelor
Se verifică integritatea tuturor componentelor.

### 4. Montarea și Testarea
EGR-ul este montat înapoi și testat.

## Beneficiile Curățării EGR

- **Performanță restaurată**: Motorul funcționează la performanța originală
- **Consum redus**: Eficiența combustibilului se îmbunătățește
- **Emisii reduse**: Respectarea normelor de emisii
- **Funcționare stabilă**: Eliminarea problemelor la ralanti

## Prevenirea Problemelor EGR

- Folosește combustibil de calitate
- Fă întreținerea regulată
- Evită conducerea prea multă în oraș
- Monitorizează indicatorii de pe bord

## Concluzie

EGR-ul este esențial pentru performanța și eficiența mașinii. Curățarea regulată previne problemele majore și menține performanța optimă.`,
    author: 'Echipa PRTuning',
    publishedAt: '2024-01-05',
    readTime: '7 min',
    category: 'EGR',
    tags: ['EGR', 'curățare', 'performanță', 'întreținere'],
    image: '/images/blog/egr-cleaning.jpg',
    featured: false
  }
]

const categories = [
  { name: 'Toate', count: blogPosts.length, active: true },
  { name: 'Chiptuning', count: blogPosts.filter(post => post.category === 'Chiptuning').length, active: false },
  { name: 'DPF', count: blogPosts.filter(post => post.category === 'DPF').length, active: false },
  { name: 'EGR', count: blogPosts.filter(post => post.category === 'EGR').length, active: false },
  { name: 'AdBlue', count: blogPosts.filter(post => post.category === 'AdBlue').length, active: false },
  { name: 'Diagnostic', count: blogPosts.filter(post => post.category === 'Diagnostic').length, active: false }
]

export default function BlogPage() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="section-padding hero-bg">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-heading font-bold text-white mb-6">
              <span className="text-gradient">Blog</span> PRTuning
            </h1>
            <p className="text-xl text-pr-neutral/80 max-w-3xl mx-auto">
              Descoperă cele mai recente articole despre tuning auto, performanță motor 
              și sfaturi utile de la experții noștri.
            </p>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="section-padding bg-pr-dark">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-heading font-bold text-white mb-6">
              Categorii
            </h2>
            <div className="flex flex-wrap justify-center gap-4">
              {categories.map((category, index) => (
                <button
                  key={index}
                  className={`px-6 py-3 rounded-full border-2 transition-all duration-300 ${
                    category.active
                      ? 'border-pr-orange bg-pr-orange/10 text-pr-orange'
                      : 'border-pr-neutral/30 text-pr-neutral/70 hover:border-pr-orange/50 hover:text-pr-orange'
                  }`}
                >
                  {category.name} ({category.count})
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="section-padding bg-pr-subtle/10">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-heading font-bold text-white mb-6">
              Articol Recomandat
            </h2>
          </div>
          {blogPosts.filter(post => post.featured).map((post) => (
            <div key={post.id} className="max-w-4xl mx-auto">
              <div className="card group hover:scale-105 transition-all duration-300">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div className="aspect-video bg-pr-subtle/30 rounded-lg overflow-hidden">
                    <div className="w-full h-full flex items-center justify-center">
                      <div className="text-center">
                        <div className="w-16 h-16 mx-auto mb-4 bg-pr-orange/20 rounded-full flex items-center justify-center">
                          <Zap className="w-8 h-8 text-pr-orange" />
                        </div>
                        <p className="text-pr-neutral/60 text-sm">
                          Imagine articol<br />
                          (Înlocuiește cu fotografie reală)
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col justify-center">
                    <div className="flex items-center space-x-4 mb-4">
                      <span className="px-3 py-1 bg-pr-orange/20 text-pr-orange text-sm rounded-full">
                        {post.category}
                      </span>
                      <span className="px-3 py-1 bg-pr-turquoise/20 text-pr-turquoise text-sm rounded-full">
                        Recomandat
                      </span>
                    </div>
                    <h3 className="text-2xl font-heading font-bold text-white mb-4 group-hover:text-pr-orange transition-colors duration-300">
                      {post.title}
                    </h3>
                    <p className="text-pr-neutral/80 mb-6 leading-relaxed">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center space-x-6 text-sm text-pr-neutral/70 mb-6">
                      <div className="flex items-center space-x-2">
                        <Calendar className="w-4 h-4" />
                        <span>{new Date(post.publishedAt).toLocaleDateString('ro-RO')}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Clock className="w-4 h-4" />
                        <span>{post.readTime}</span>
                      </div>
                    </div>
                    <Link 
                      href={`/blog/${post.slug}`}
                      className="btn-primary inline-flex items-center space-x-2 w-fit"
                    >
                      <span>Citește Articolul</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* All Posts */}
      <section className="section-padding bg-pr-dark">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-heading font-bold text-white mb-6">
              Toate Articolele
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <article key={post.id} className="card group hover:scale-105 transition-all duration-300">
                <div className="aspect-video bg-pr-subtle/30 rounded-lg overflow-hidden mb-6">
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-12 h-12 mx-auto mb-2 bg-pr-orange/20 rounded-full flex items-center justify-center">
                        {post.category === 'Chiptuning' && <Zap className="w-6 h-6 text-pr-orange" />}
                        {post.category === 'DPF' && <Settings className="w-6 h-6 text-pr-turquoise" />}
                        {post.category === 'EGR' && <Wrench className="w-6 h-6 text-pr-orange" />}
                      </div>
                      <p className="text-pr-neutral/60 text-xs">
                        Imagine articol
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <span className="px-3 py-1 bg-pr-orange/20 text-pr-orange text-xs rounded-full">
                      {post.category}
                    </span>
                    <div className="flex items-center space-x-2 text-xs text-pr-neutral/70">
                      <Calendar className="w-3 h-3" />
                      <span>{new Date(post.publishedAt).toLocaleDateString('ro-RO')}</span>
                    </div>
                  </div>
                  
                  <h3 className="text-lg font-heading font-semibold text-white group-hover:text-pr-orange transition-colors duration-300">
                    {post.title}
                  </h3>
                  
                  <p className="text-pr-neutral/80 text-sm leading-relaxed">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between text-xs text-pr-neutral/70">
                    <div className="flex items-center space-x-2">
                      <Clock className="w-3 h-3" />
                      <span>{post.readTime}</span>
                    </div>
                    <Link 
                      href={`/blog/${post.slug}`}
                      className="text-pr-orange hover:text-pr-orange/80 font-medium flex items-center space-x-1"
                    >
                      <span>Citește</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="section-padding bg-gradient-to-br from-pr-orange/10 to-pr-turquoise/10">
        <div className="container-custom">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-heading font-bold text-white mb-6">
              Abonează-te la Newsletter
            </h2>
            <p className="text-pr-neutral/80 mb-8">
              Primește cele mai recente articole și sfaturi despre tuning auto direct în inbox-ul tău.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Adresa ta de email"
                className="flex-1 px-4 py-3 bg-pr-subtle/50 border border-pr-neutral/30 rounded-lg text-white placeholder-pr-neutral/50 focus:border-pr-orange focus:ring-1 focus:ring-pr-orange focus:outline-none transition-colors duration-300"
              />
              <button className="btn-primary px-8 py-3">
                Abonează-te
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
