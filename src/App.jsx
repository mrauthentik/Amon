import Navbar from './components/Navbar'
import AboutSection from './components/AboutSection'
import ProductsSection from './components/ProductsSection'
import LeadershipSection from './components/LeadershipSection'
import SustainabilitySection from './components/SustainabilitySection'
import InvestmentSection from './components/InvestmentSection'
import SocialResponsibilitySection from './components/SocialResponsibilitySection'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <section className="px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-10 sm:pb-14">
          <div className="relative max-w-6xl mx-auto h-[40vh] sm:h-[50vh] rounded-3xl overflow-hidden bg-black shadow-2xl">
            <img
              src="/assets/zuma_rock_pic.jpg"
              alt="Zuma Rock, Abuja"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />
            <div className="absolute bottom-6 left-0 right-0 text-center">
              <p className="text-white/90 text-xs sm:text-sm font-semibold uppercase tracking-[0.25em]">
                Abuja &middot; Nigeria
              </p>
            </div>
          </div>
        </section>
        <AboutSection />
        <section className="px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <div className="relative max-w-6xl mx-auto h-[40vh] sm:h-[50vh] rounded-3xl overflow-hidden bg-black shadow-2xl">
            <img
              src="/assets/extracted_p4_0.jpeg"
              alt="Ecore operations"
              className="w-full h-full object-cover"
            />
          </div>
        </section>
        <ProductsSection />
        <LeadershipSection />
        <SustainabilitySection />
        <InvestmentSection />
        <section className="px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <div className="relative max-w-6xl mx-auto h-[40vh] sm:h-[50vh] rounded-3xl overflow-hidden bg-black shadow-2xl">
            <img
              src="/assets/man.jpeg"
              alt="Ecore team member"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </section>
        <SocialResponsibilitySection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}

export default App
