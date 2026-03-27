import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Services } from "@/components/sections/Services";
import { Experience } from "@/components/sections/Experience";
import { Education } from "@/components/sections/Education";
import { Contact } from "@/components/sections/Contact";
import { Donate } from "@/components/sections/Donate";
import { FadeInWhenVisible, ParallaxWrapper } from "@/components/ui/ParallaxWrapper";

export default function Home() {
  return (
    <main className="relative min-h-screen selection:bg-white selection:text-black">
      <Navbar />
      <Hero />
      
      <FadeInWhenVisible>
        <section id="about" className="py-32 px-4 relative">
          <div className="container mx-auto max-w-4xl text-center">
            <h2 className="text-gradient mb-8 text-4xl font-black md:text-7xl tracking-tighter uppercase">About Me</h2>
            <p className="text-xl text-muted-foreground leading-relaxed font-medium">
              Results-driven Senior Software Engineer with ~3 years of industrial experience designing and scaling high-performance backend systems and distributed architectures. 
              Proven expertise in building resilient infrastructure, optimizing large-scale data processing pipelines, and leading system overhauls that reduce costs by up to 90% and boost performance by 800%.
            </p>
          </div>
          <div className="absolute top-0 right-0 w-1/3 h-full bg-white/[0.02] -z-10 blur-3xl rounded-full" />
        </section>
      </FadeInWhenVisible>

      <section id="experience" className="py-32 px-4 relative">
        <div className="container mx-auto">
          <FadeInWhenVisible>
            <h2 className="text-gradient mb-16 text-4xl font-black md:text-7xl tracking-tighter text-center uppercase">Experience</h2>
          </FadeInWhenVisible>
          <Experience />
        </div>
      </section>

      <section id="education" className="py-32 px-4 relative">
        <div className="container mx-auto">
          <FadeInWhenVisible>
            <h2 className="text-gradient mb-16 text-4xl font-black md:text-7xl tracking-tighter text-center uppercase">Education</h2>
          </FadeInWhenVisible>
          <Education />
        </div>
      </section>

      <section id="projects" className="py-32 px-4">
        <div className="container mx-auto">
          <FadeInWhenVisible>
            <h2 className="text-gradient mb-16 text-4xl font-black md:text-7xl tracking-tighter text-center uppercase">Selected Works</h2>
          </FadeInWhenVisible>
          <ParallaxWrapper offset={30}>
            <Projects />
          </ParallaxWrapper>
        </div>
      </section>

      <section id="services" className="py-32 px-4 relative overflow-hidden">
        <div className="container mx-auto">
          <FadeInWhenVisible>
            <h2 className="text-gradient mb-16 text-4xl font-black md:text-7xl tracking-tighter text-center uppercase">Expertise</h2>
          </FadeInWhenVisible>
          <Services />
        </div>
        <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-white/[0.01] -z-10 blur-3xl rounded-full translate-y-1/2" />
      </section>

      <Donate />
      
      <Contact />

      <footer className="py-20 border-t border-white/5 text-center">
        <p className="text-xs font-bold tracking-[0.3em] uppercase opacity-40">
          © {new Date().getFullYear()} PK Studio. Built with Precision.
        </p>
      </footer>
    </main>
  );
}
