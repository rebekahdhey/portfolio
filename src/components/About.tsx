
import MockupGrid from "./MockupGrid"
import ScrubText from "./ScrubText"
import ServicesReveal from "./ServicesReveal"
import { aboutContent } from "../data/about"

const display =
  "mx-auto max-w-5xl text-center font-display font-light leading-[1.12] tracking-tight text-[clamp(2rem,5.2vw,4rem)]"

function About() {
  return (
    <section id="about" className="bg-night text-paper">
      <MockupGrid
        images={aboutContent.heroImages}
        className="pb-24 pt-28 sm:pb-32 sm:pt-36"
      />

      <div className="px-6 pb-32 sm:pb-40">
        <ScrubText className={display}>
          {aboutContent.statement}
        </ScrubText>
      </div>

      <ServicesReveal image={aboutContent.servicesImage} />

      <div className="px-6 py-32 sm:py-48">
        <ScrubText className={display}>
          I’m a <em className="font-medium">frontend developer</em> focused on
          creating digital experiences that are clean, responsive, and
          intentional — combining thoughtful design with the structure of code.
        </ScrubText>
      </div>

      <MockupGrid
        images={aboutContent.outroImages}
        className="pb-28 sm:pb-40"
      />
    </section>
  )
}

export default About
