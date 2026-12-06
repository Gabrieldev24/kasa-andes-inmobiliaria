import { Helmet } from 'react-helmet-async'
import AboutSection from '@/components/home/AboutSection'
import CategoriesSection from '@/components/home/CategoriesSection'
import CtaBanner from '@/components/home/CtaBanner'
import FeaturedSection from '@/components/home/FeaturedSection'
import HeroSection from '@/components/home/HeroSection'
import TestimonialsSection from '@/components/home/TestimonialsSection'

export default function HomePage() {
  return (
    <>
      <Helmet>
        <title>KasaAndes | Constructora e inmobiliaria en Lima</title>
        <meta
          name="description"
          content="Encuentra tu hogar ideal en Lima. Proyectos residenciales y de inversión en Miraflores, Barranco, La Molina y más distritos, con acompañamiento KasaAndes."
        />
      </Helmet>

      <HeroSection />
      <AboutSection />
      <CategoriesSection />
      <FeaturedSection />
      <TestimonialsSection />
      <CtaBanner />
    </>
  )
}
