import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Origen from "@/components/Origen";
import Rituales from "@/components/Rituales";
import Botanica from "@/components/Botanica";
import Esencias from "@/components/Esencias";
import Consulta from "@/components/Consulta";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Origen />
        <Rituales />
        <Botanica />
        <Esencias />
        <Consulta />
      </main>
      <Footer />
    </>
  );
}
