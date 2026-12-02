import About from "./components/About"
import Contact from "./components/Contact"
import Experience from "./components/Experience"
import Hero from "./components/Hero"
import Nav from "./components/Nav"
import Projects from "./components/Projects"
import Skills from "./components/Skills"
import SmoothScroll from "./components/SmoothScroll"
import ToolsMarquee from "./components/ToolsMarquee"

function App() {
  return (
    <>
      <SmoothScroll />
      <Nav />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <ToolsMarquee />
        <Skills />
        <Contact />
      </main>
    </>
  )
}

export default App