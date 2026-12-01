import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Skills } from "@/components/sections/skills";
import { Projects } from "@/components/sections/projects";
import { Experience } from "@/components/sections/experience";
import { Education } from "@/components/sections/education";
import { Certifications } from "@/components/sections/certifications";
import { Contact } from "@/components/sections/contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />

      {/* Experience + Education — cream/dark background */}
      <section
        id="experience"
        className="bg-[#F5F0E8] py-24 dark:bg-[#1c1710] sm:py-32"
        aria-label="Experience and Education"
      >
        <div className="mx-auto w-full max-w-6xl px-6 sm:px-8 lg:px-10">
          <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
            <Experience />
            <Education />
          </div>
        </div>
      </section>

      {/* Certifications + Contact — dark background */}
      <section
        id="certifications"
        className="bg-[#141008] py-24 sm:py-32"
        aria-label="Certifications and Contact"
      >
        <div className="mx-auto w-full max-w-6xl px-6 sm:px-8 lg:px-10">
          <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
            <Certifications />
            <Contact />
          </div>
        </div>
      </section>
    </>
  );
}
