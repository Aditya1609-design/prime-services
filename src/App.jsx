import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import About from "./components/About";
import Contacts from "./components/Contacts";
import Footer from "./components/Footer";
import WhyChooseUs from "./components/WhyChooseUs";
import Stats from "./components/Stats";
import Testimonials from "./components/Testimonials";
import Process from "./components/Process";
import WhatsAppButton from "./components/WhatsappButton";
import SolarCalculator from "./components/SolarCalculator";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Services />
      <SolarCalculator />
      <WhyChooseUs/>
      <Process />
      <Stats />
      <Testimonials />
      <About />
      <Contacts />
      <Footer />
      <WhatsAppButton />
    </>
  );
}

export default App;