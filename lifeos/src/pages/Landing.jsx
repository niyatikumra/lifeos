import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import LifeOSStory from "../components/LifeOSStory";
import WhyLifeOS from "../components/WhyLifeOS";
import Quote from "../components/Quote";
import Access from "../components/Access";
import CTA from "../components/CTA";

export default function Landing() {
  return (
    <div>
      <Navbar />
      <Hero />
      <Quote />
      <LifeOSStory />
      
      <WhyLifeOS />
      <Access />
      <CTA />
    </div>
  );
}
