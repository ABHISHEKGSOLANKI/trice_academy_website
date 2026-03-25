import CTA from "../components/home/CTA";
import Courses from "../components/home/Courses";
import Ecosystem from "../components/home/Ecosystem";
import FAQ from "../components/home/FAQ";
import Faculty from "../components/home/Faculty";
import Hero from "../components/home/Hero";
import Testimonials from "../components/home/Testimonials";
import TrustStrip from "../components/home/TrustStrip";
import WhyUs from "../components/home/WhyUs";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <WhyUs />
      <Courses limit={3} />
      <Ecosystem />
      <Faculty />
      <Testimonials />
      <FAQ />
      <CTA />
    </>
  );
}
