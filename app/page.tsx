import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { ProductsSection } from "@/components/products-section"
import { TrustSection } from "@/components/trust-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#8AA624] focus:text-white focus:rounded-lg"
      >
        Saltar al contenido principal
      </a>
      <Navbar />
      <main id="main-content" className="min-h-screen">
        <HeroSection />
        <ProductsSection />
        <TrustSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
