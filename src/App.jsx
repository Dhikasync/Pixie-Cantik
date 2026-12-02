import { copy } from './data/copy'
import Footer from './components/layout/Footer'
import Navbar from './components/layout/Navbar'
import About from './components/sections/About'
import Booking from './components/sections/Booking'
import Contact from './components/sections/Contact'
import Gallery from './components/sections/Gallery'
import Hero from './components/sections/Hero'
import Services from './components/sections/Services'
import Testimonials from './components/sections/Testimonials'
import TrustStrip from './components/sections/TrustStrip'
import WhyChooseUs from './components/sections/WhyChooseUs'

export default function App() {
  return (
    <div id="top">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-60 focus:rounded-md focus:bg-text focus:px-4 focus:py-2 focus:text-text-inverse"
      >
        {copy.skipLink}
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <TrustStrip />
        <About />
        <Services />
        <WhyChooseUs />
        <Gallery />
        <Testimonials />
        <Booking />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
