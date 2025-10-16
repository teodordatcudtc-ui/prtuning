# PRTuning - Site Web Atelier Tuning Auto

Site web complet funcțional pentru atelierul de tuning auto PRTuning, dezvoltat cu Next.js 14, TypeScript și Tailwind CSS.

## 🚀 Caracteristici

- **Design Premium**: Paletă de culori industrială cu accent orange și turquoise
- **Responsive**: Design mobil-first optimizat pentru toate dispozitivele
- **SEO Optimizat**: Meta tags complete, JSON-LD, sitemap.xml, robots.txt
- **Performanță**: Lazy loading, optimizare imagini, critical CSS
- **Accesibilitate**: Aria labels, contrast ratio, navigare keyboard
- **Elemente Interactive**: Hero animat, before/after slider, simulator performanță

## 📁 Structura Proiectului

```
prtuning-website/
├── app/                          # App Router Next.js 14
│   ├── globals.css              # Stiluri globale și Tailwind
│   ├── layout.tsx               # Layout principal cu SEO
│   ├── page.tsx                 # Pagina principală
│   ├── despre/                  # Pagina Despre Noi
│   ├── servicii/                # Paginile serviciilor
│   │   ├── page.tsx            # Lista serviciilor
│   │   ├── chiptuning/         # Chiptuning Stage 1/2
│   │   ├── dpf/                # Servicii DPF
│   │   ├── egr/                # Servicii EGR
│   │   ├── adblue/             # Servicii AdBlue
│   │   └── diagnoza/           # Diagnostic Auto
│   ├── galerie/                 # Galerie Before & After
│   ├── blog/                    # Blog și articole
│   │   ├── page.tsx            # Lista articolelor
│   │   └── [slug]/             # Articole individuale
│   ├── contact/                 # Pagina Contact
│   ├── politica-confidentialitate/ # Politica de confidențialitate
│   └── termeni-conditii/        # Termeni și condiții
├── components/                   # Componente React
│   ├── Header.tsx              # Header cu navigare
│   ├── Footer.tsx              # Footer cu informații
│   ├── Logo.tsx                # Logo SVG personalizat
│   ├── CookieConsent.tsx       # Banner cookie consent
│   ├── sections/               # Secțiuni pagină principală
│   │   ├── HeroSection.tsx     # Hero cu animații
│   │   ├── ServicesSection.tsx # Carduri servicii flip
│   │   ├── AboutPreview.tsx    # Preview Despre Noi
│   │   ├── GalleryPreview.tsx  # Preview Galerie
│   │   ├── TestimonialsSection.tsx # Testimoniale carousel
│   │   └── CTA.tsx             # Call-to-action
│   ├── EngineScan.tsx          # Animație scan motor
│   ├── BeforeAfterSlider.tsx   # Slider before/after
│   └── PowerSimulator.tsx      # Simulator performanță
├── public/                      # Fișiere statice
│   ├── robots.txt              # Configurare crawler
│   ├── sitemap.xml             # Sitemap XML
│   └── site.webmanifest        # PWA manifest
├── package.json                 # Dependințe și scripturi
├── next.config.js              # Configurare Next.js
├── tailwind.config.js          # Configurare Tailwind
├── tsconfig.json               # Configurare TypeScript
└── README.md                   # Acest fișier
```

## 🛠️ Tehnologii Folosite

- **Next.js 14** - Framework React cu App Router
- **TypeScript** - Tipizare statică
- **Tailwind CSS** - Framework CSS utility-first
- **Framer Motion** - Animații și tranziții
- **Lucide React** - Iconițe SVG
- **React Intersection Observer** - Detectare scroll

## 📦 Instalare și Configurare

### Cerințe Preliminare

- Node.js 18+ 
- npm sau yarn

### Pași de Instalare

1. **Clonează repository-ul**
   ```bash
   git clone [url-repository]
   cd prtuning-website
   ```

2. **Instalează dependințele**
   ```bash
   npm install
   # sau
   yarn install
   ```

3. **Rulează în modul dezvoltare**
   ```bash
   npm run dev
   # sau
   yarn dev
   ```

4. **Deschide în browser**
   ```
   http://localhost:3000
   ```

## 🚀 Comenzi Disponibile

```bash
# Dezvoltare
npm run dev          # Rulează server dezvoltare
npm run build        # Construiește pentru producție
npm run start        # Rulează build-ul de producție
npm run lint         # Verifică codul cu ESLint

# Export static (pentru hosting)
npm run export       # Generează fișiere statice
```

## 🎨 Personalizare

### Paleta de Culori

Site-ul folosește următoarea paletă de culori (definită în `tailwind.config.js`):

```javascript
colors: {
  'pr-dark': '#0B0E13',        // Background principal
  'pr-orange': '#FF6A00',      // Accent principal
  'pr-turquoise': '#2EC4B6',   // Accent secundar
  'pr-neutral': '#E6E6E6',     // Text principal
  'pr-subtle': '#262B33',      // Panouri subtile
}
```

### Fonturi

- **Titluri**: Oswald (Google Fonts)
- **Body**: Inter (Google Fonts)

### Imagini

Pentru a înlocui imaginile placeholder:

1. **Imagini Hero**: Înlocuiește imaginile din `/public/images/`
2. **Imagini Servicii**: Adaugă imagini pentru fiecare serviciu
3. **Imagini Galerie**: Adaugă imagini before/after reale
4. **Imagini Blog**: Adaugă imagini pentru articole

### Conținut

Pentru a modifica conținutul:

1. **Informații Contact**: Editează în `app/layout.tsx` (JSON-LD)
2. **Servicii**: Modifică în `app/servicii/[serviciu]/page.tsx`
3. **Articole Blog**: Adaugă în `app/blog/[slug]/page.tsx`
4. **Testimoniale**: Editează în `components/sections/TestimonialsSection.tsx`

## 📱 Responsive Design

Site-ul este optimizat pentru:

- **Mobile**: 320px - 768px
- **Tablet**: 768px - 1024px  
- **Desktop**: 1024px+

## 🔍 SEO și Performanță

### Meta Tags

- Title și description pentru fiecare pagină
- Open Graph tags pentru social media
- Twitter Card tags
- Canonical URLs
- Hreflang pentru limba română

### JSON-LD Schema

- LocalBusiness schema complet
- Informații contact, program, servicii
- Coordonate GPS pentru Google Maps

### Optimizări Performanță

- Lazy loading pentru imagini
- Critical CSS inline
- Preconnect pentru fonturi Google
- Optimizare bundle Next.js

## 🚀 Deployment

### Vercel (Recomandat)

1. Conectează repository-ul la Vercel
2. Configurează variabilele de mediu
3. Deploy automat la push

### Netlify

1. Conectează repository-ul la Netlify
2. Configurează build command: `npm run build`
3. Configurează publish directory: `out`

### Hosting Static

1. Rulează `npm run export`
2. Uploadează conținutul din `out/` pe server

## 📋 Checklist Post-Lansare

### SEO
- [ ] Verifică meta tags pe toate paginile
- [ ] Submit sitemap.xml la Google Search Console
- [ ] Configurează Google Analytics
- [ ] Verifică structura JSON-LD
- [ ] Testează mobile-friendly cu Google

### Imagini și Conținut
- [ ] Înlocuiește toate imaginile placeholder
- [ ] Adaugă favicon personalizat
- [ ] Verifică toate linkurile interne
- [ ] Testează formularul de contact
- [ ] Verifică informațiile de contact

### Tehnic
- [ ] Configurează SSL certificate
- [ ] Testează pe toate dispozitivele
- [ ] Verifică viteza de încărcare
- [ ] Testează accesibilitatea
- [ ] Configurează backup-uri

## 🛠️ Dezvoltare

### Adăugare Pagină Nouă

1. Creează folder în `app/[nume-pagina]/`
2. Adaugă `page.tsx` cu metadata
3. Actualizează `sitemap.xml`
4. Adaugă link în navigare

### Adăugare Componentă

1. Creează fișier în `components/`
2. Exportă componenta default
3. Importă unde este necesar
4. Adaugă stiluri Tailwind

### Modificare Stiluri

1. Editează `tailwind.config.js` pentru culori noi
2. Adaugă clase custom în `app/globals.css`
3. Folosește clase Tailwind existente

## 📞 Suport

Pentru întrebări sau probleme:

- **Email**: contact@prtuning.ro
- **Telefon**: 0768423978
- **Adresă**: Drumul Fermei 123, Popești-Leordeni 077160

## 📄 Licență

Acest proiect este dezvoltat pentru PRTuning. Toate drepturile rezervate.

---

**Dezvoltat cu ❤️ pentru performanță maximă**
