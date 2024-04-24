import { Helmet } from 'react-helmet-async';
import AboutUs from './_components/AboutUs';
import Effortless from './_components/Effortless';
import Hero from './_components/Hero';
import NavBare from './_components/NavBare';
import Services from './_components/Services';
import GetStarted from './_components/GetStarted';
import HowDoesWork from './_components/HowDoesWork';
import PricingPlans from './_components/PricingPlans';
import ContactUs from './_components/ContactUs';
import TextAnimations from './_components/TextAnimations';
import Footer from './_components/Footer';

export default function LandingPage() {
  return (
    <div className="overflow-hidden">
      <Helmet>
        <title>Zedze Aethetics Platform</title>
      </Helmet>
      <NavBare />
      <Hero />
      <AboutUs />
      <Services />
      <Effortless />
      <GetStarted />
      <HowDoesWork />
      <PricingPlans />
      <ContactUs />
      <TextAnimations />
      <Footer />
    </div>
  );
}
