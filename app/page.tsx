import Navbar from "@/components/Navbar";
import HorizontalSite from "@/components/HorizontalSite";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";

export default function Home() {
  return (
    <main>
      <ScrollProgress />
      <Navbar />
      <HorizontalSite />
    </main>
  );
}
