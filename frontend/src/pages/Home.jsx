import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import ServicesRow from "../components/ServicesRow";
import WhyChoose from "../components/WhyChoose";
import PopularServices from "../components/PopularServices";
import HowItWorks from "../components/HowItWorks";
import Technicians from "../components/Technicians";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <div className="max-w-7xl mx-auto px-4">
        <ServicesRow />
        <WhyChoose />
        <PopularServices />
        <HowItWorks />
        <Technicians />
      </div>
      <Footer />
    </>
  );
}