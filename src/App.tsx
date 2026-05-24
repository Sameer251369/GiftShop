import { Collections } from './components/Collections'
import { ContactCTA } from './components/ContactCTA'
import { CraftSection } from './components/CraftSection'
import { Footer } from './components/Footer'
import { Gallery } from './components/Gallery'
import { Hero } from './components/Hero'
import { Marquee } from './components/Marquee'
import { Navbar } from './components/Navbar'
import { ProductShowcase } from './components/ProductShowcase'
import { Testimonials } from './components/Testimonials'

function App() {
  return (
    <div className="min-h-svh bg-cream antialiased">
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Collections />
        <ProductShowcase />
        <CraftSection />
        <Gallery />
        <Testimonials />
        <ContactCTA />
      </main>
      <Footer />
    </div>
  )
}

export default App
