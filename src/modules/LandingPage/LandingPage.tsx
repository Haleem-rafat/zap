import AboutUs from './_components/AboutUs';
import Hero from './_components/Hero';
import NavBare from './_components/NavBare';

export default function LandingPage() {
  return (
    <div className="mx-auto max-w-[1440px]">
      <NavBare />
      <Hero />
      <AboutUs />
    </div>
  );
}
