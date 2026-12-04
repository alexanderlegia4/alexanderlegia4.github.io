import NavBar from "./modules/NavBar"
import Hero from "./modules/Hero"
import Section from "./modules/Section"
import Projects from "./modules/Projects"
import Footer from "./modules/Footer"

function App() {
  return (
    <div className="min-h-screen">
      <NavBar />
      <Hero />
      <Section />
      <Projects />
      <Footer />
    </div>
  )
}

export default App