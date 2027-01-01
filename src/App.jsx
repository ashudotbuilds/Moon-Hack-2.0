import { useEffect, useState } from "react";
import IntroShutter from "@/components/motion/IntroShutter.jsx";
import ScrollProgressRail from "@/components/motion/ScrollProgressRail.jsx";
import AmbientCursor from "@/components/motion/AmbientCursor.jsx";
import OrbitalScrollTop from "@/components/motion/OrbitalScrollTop.jsx";
import ClickSpark from "@/components/reactbits/ClickSpark.jsx";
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
import OrganisersPage from "@/components/OrganisersPage.jsx";
import NotFoundPage from "@/components/NotFoundPage.jsx";

function getRoute() {
  if (typeof window === "undefined") return "home";
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  const hash = window.location.hash || "";

  if (
    hash.startsWith("#/organisers") ||
    hash.startsWith("#/organizers") ||
    hash.startsWith("#/team") ||
    path === "/organisers" ||
    path === "/organizers" ||
    path === "/team"
  ) {
    return "organisers";
  }

  if (path === "/" || path === "/index.html") {
    return "home";
  }

  return "not-found";
}

export default function App() {
  const [route, setRoute] = useState(getRoute);

  useEffect(() => {
    const syncRoute = () => {
      const hash = window.location.hash || "";
      if (
        hash &&
        !hash.startsWith("#/") &&
        window.location.pathname !== "/" &&
        window.location.pathname !== "/index.html"
      ) {
        window.history.replaceState(null, "", "/" + hash);
      }
      setRoute(getRoute());
    };
    window.addEventListener("hashchange", syncRoute);
    window.addEventListener("popstate", syncRoute);
    return () => {
      window.removeEventListener("hashchange", syncRoute);
      window.removeEventListener("popstate", syncRoute);
    };
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;

    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    if (getRoute() === "home") {
      const hash = window.location.hash || "";
      if (hash !== "#top") {
        window.history.replaceState(
          null,
          "",
          `${window.location.pathname}${window.location.search}#top`,
        );
      }
      window.scrollTo(0, 0);
    }
  }, []);

  useEffect(() => {
    if (route === "organisers") {
      window.scrollTo(0, 0);
      return;
    }
    if (route === "home") {
      const hash = window.location.hash;
      if (!hash || hash === "#top" || hash === "#") {
        window.scrollTo(0, 0);
        return;
      }
      if (!hash.startsWith("#/")) {
        const id = hash.slice(1);
        requestAnimationFrame(() => {
          const el = document.getElementById(id);
          if (el) el.scrollIntoView();
        });
      }
    }
  }, [route]);

  if (route === "not-found") {
    return <NotFoundPage />;
  }

  return (
    <ClickSpark
      sparkColor={["#f07c2e", "#f2ede4"]}
      sparkSize={8}
      sparkRadius={18}
      sparkCount={8}
      duration={320}
    >
      <div className="relative min-h-screen bg-[#0b0e13] text-[#f2ede4] overflow-x-clip">
        <IntroShutter />
        <ScrollProgressRail />
        <AmbientCursor />
        <Navbar route={route} />
        <main id="main">
          {route === "organisers" ? (
            <OrganisersPage />
          ) : (
            <>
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
            </>
          )}
        </main>
        <Footer />
        <OrbitalScrollTop />
      </div>
    </ClickSpark>
  );
}
