import WhyChooseUs from "../WhyChooseUs/WhyChooseUs";
import FAQs from "./FAQ/FAQs";
import Featured from "./Featured/Featured";
import HeroSection from "./HeroSection/HeroSection";
import Testimonials from "./Testimonials/Testimonials";

const Home = () => {
  return (
    <>
      <HeroSection />
      <Featured />
      <WhyChooseUs />
      <Testimonials />
      <FAQs />
    </>
  );
};

export default Home;
