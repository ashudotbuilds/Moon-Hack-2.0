import IntroShutter from "@/components/motion/IntroShutter.jsx";
import ScrollProgressRail from "@/components/motion/ScrollProgressRail.jsx";
import AmbientCursor from "@/components/motion/AmbientCursor.jsx";
import OrbitalScrollTop from "@/components/motion/OrbitalScrollTop.jsx";
import Navbar from "@/components/Navbar.jsx";
import Hero from "@/components/Hero.jsx";
import Manifesto from "@/components/Manifesto.jsx";
import OrbitalBand from "@/components/OrbitalBand.jsx";
import AboutSection from "@/components/AboutSection.jsx";
import TracksSection from "@/components/TracksSection.jsx";
import TimelineSection from "@/components/TimelineSection.jsx";
import PerksSection from "@/components/PerksSection.jsx";
import AudienceAndRules from "@/components/AudienceAndRules.jsx";
import RegisterSection from "@/components/RegisterSection.jsx";
import { FaqSection, Footer } from "@/components/FaqAndFooter.jsx";
import ContactSection from "@/components/ContactSection.jsx";
import NotFoundPage from "@/components/NotFoundPage.jsx";

function isKnownHomeRoute() {
  if (typeof window === "undefined") return true;
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  return path === "/" || path === "/index.html";
}

export default function App() {
  if (!isKnownHomeRoute()) {
    return <NotFoundPage />;
  }

  return (
    <div className="relative min-h-screen bg-[#0b0e13] text-[#f2ede4] overflow-x-clip">
      <IntroShutter />
      <ScrollProgressRail />
      <AmbientCursor />
      <Navbar />
      <main id="main">
        <Hero />
        <Manifesto />
        <OrbitalBand />
        <AboutSection />
        <TracksSection />
        <TimelineSection />
        <PerksSection />
        <AudienceAndRules />
        <RegisterSection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
      <OrbitalScrollTop />
    </div>
  );
}
