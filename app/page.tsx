import Navbar from '@/components/navbar'
import Hero from '@/components/hero'
import Services from '@/components/services'
import About from '@/components/about'
import Branches from '@/components/branches'
import Testimonials from '@/components/testimonials'
import Gallery from '@/components/gallery'
import CTA from '@/components/cta'
import Footer from '@/components/footer'
import WhatsAppButton from '@/components/whatsapp-button'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Services />
      <About />
      <Branches />
      <Gallery />
      <Testimonials />
      <CTA />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
