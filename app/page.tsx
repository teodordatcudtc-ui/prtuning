import HeroSection from '@/components/sections/HeroSection'
import ServicesSection from '@/components/sections/ServicesSection'
import AboutPreview from '@/components/sections/AboutPreview'
import GalleryPreview from '@/components/sections/GalleryPreview'
import TestimonialsSection from '@/components/sections/TestimonialsSection'
import CTA from '@/components/sections/CTA'
import PowerSimulator from '@/components/PowerSimulator'

export default function Home() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <ServicesSection />
      <PowerSimulator />
      <AboutPreview />
      <GalleryPreview />
      <TestimonialsSection />
      <CTA />
    </div>
  )
}
