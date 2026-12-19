import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Superpower from "@/components/Superpower";
import About from "@/components/About";
import Life from "@/components/Life";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import KawaiiFollower from "@/components/KawaiiFollower";
import ScrollProgress from "@/components/ScrollProgress";

export default function Home() {
  return (
    <main>
      <ScrollProgress />
      <KawaiiFollower />
      <Navbar />
      <Hero />
      <Projects />
      <Superpower />
      <About />
      <Life />
      <Contact />
      <Footer />
    </main>
  );
}
