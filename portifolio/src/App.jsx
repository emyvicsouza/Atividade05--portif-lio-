import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Gallery from './components/Gallery.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

function App() {
  return (
    <div>
      <Navbar />
      <div style={{ paddingTop: "70px" }}>
        <Hero />
        <About />
        <Gallery />
        <Contact />
        <Footer />
      </div>
    </div>
  )
}

export default App
