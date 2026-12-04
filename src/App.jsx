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
        <ProductsSection />
        <LeadershipSection />
        <SustainabilitySection />
        <InvestmentSection />
        <section className="px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <div className="max-w-xl mx-auto">
            <img
              src="/assets/man.jpeg"
              alt="Ecore team member"
              className="w-full h-auto rounded-3xl shadow-2xl bg-gray-100"
            />
          </div>
        </section>
        <SocialResponsibilitySection />
        <section className="px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <div className="relative max-w-4xl mx-auto h-[35vh] sm:h-[45vh] rounded-3xl overflow-hidden bg-black shadow-2xl">
            <img
              src="/assets/alhaji.jpeg"
              alt="Alhaji Liman"
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-5 sm:p-6">
              <p className="text-white text-sm sm:text-base font-bold tracking-wide">
                Alhaji Liman
              </p>
              <p className="text-[#D4AF37] text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em] mt-0.5">
                MD Daroo
              </p>
            </div>
          </div>
        </section>
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}

export default App
