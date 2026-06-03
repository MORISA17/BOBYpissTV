import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Pricing from "@/components/Pricing";
import HowToSubscribe from "@/components/HowToSubscribe";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-[#0A0015] text-white min-h-screen">
      <Hero />
      <Features />
      <Pricing />
      <HowToSubscribe />
      <CTA />
      <Footer />
    </main>
  );
}