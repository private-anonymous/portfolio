import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import KawaiiFollower from "@/components/KawaiiFollower";

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <KawaiiFollower />
      <Navbar />
      <Hero />
      <div className="relative z-10 -mt-16">
        <Projects />
      </div>
      <div className="relative z-20 -mt-10">
        <About />
      </div>
      <div className="relative z-10 -mt-8">
        <Experience />
      </div>
      <div className="relative z-20 -mt-12">
        <Skills />
      </div>
      <Contact />
      <Footer />
    </main>
  );
}
