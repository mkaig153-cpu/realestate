import Hero from '@/components/sections/Hero'
import FeaturedProperties from '@/components/sections/FeaturedProperties'
import PropertyCategories from '@/components/sections/PropertyCategories'
import WhyChooseUs from '@/components/sections/WhyChooseUs'
import Testimonials from '@/components/sections/Testimonials'
import CTASection from '@/components/sections/CTASection'
import ContactSection from '@/components/sections/ContactSection'

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedProperties />
      <PropertyCategories />
      <WhyChooseUs />
      <Testimonials />
      <CTASection />
      <ContactSection />
    </>
  )
}
