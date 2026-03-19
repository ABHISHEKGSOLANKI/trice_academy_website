import Navbar from "../components/layouts/Navbar";
import Hero from "../components/home/Hero";
import Courses from "../components/home/Courses";
import Ecosystem from "../components/home/Ecosystem";
import CTA from "../components/home/CTA";
import Footer from "../components/layouts/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Courses />
      <Ecosystem />
      <CTA />
      <Footer />
    </>
  );
};