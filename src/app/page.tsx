import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Services from "@/components/Services";
import WhyUs from "@/components/WhyUs";
import Process from "@/components/Process";
import AiSpotlight from "@/components/AiSpotlight";
import Engagement from "@/components/Engagement";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Services />
      <WhyUs />
      <Process />
      <AiSpotlight />
      <Engagement />
      <Contact />
    </>
  );
}
