import Navbar from "@/components/Navbar";
import Hero from "@/components/sections/Hero";
import Journey from "@/components/sections/Journey";
import WhatsNext from "@/components/sections/WhatsNext";
import Principles from "@/components/sections/Principles";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Journey />
      <WhatsNext />
      <Principles />
    </>
  );
}
