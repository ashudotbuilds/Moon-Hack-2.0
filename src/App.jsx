import { lazy, Suspense, useEffect, useState } from "react";
import IntroShutter from "@/components/motion/IntroShutter.jsx";
import ScrollProgressRail from "@/components/motion/ScrollProgressRail.jsx";
import MobileBottomDock from "@/components/motion/MobileBottomDock.jsx";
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

const OrganisersPage = lazy(() => import("@/components/OrganisersPage.jsx"));
const NotFoundPage = lazy(() => import("@/components/NotFoundPage.jsx"));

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
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }, []);

  useEffect(() => {
    if (route === "organisers") {
      window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }
    if (route === "home") {
      const hash = window.location.hash;
      if (!hash || hash === "#top" || hash === "#") {
        window.scrollTo({ top: 0, behavior: "auto" });
        return;
      }
      if (!hash.startsWith("#/")) {
        const id = decodeURIComponent(hash.slice(1));
        requestAnimationFrame(() => {
          const el = document.getElementById(id);
          if (el) {
            el.scrollIntoView({ behavior: "auto", block: "start" });
          }
        });
      }
    }
  }, [route]);

  useEffect(() => {
    const handleHashLinkClick = (event) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }
      const targetEl = event.target;
      if (!(targetEl instanceof Element)) return;
      const anchor = targetEl.closest('a[href^="#"]:not([href^="#/"])');
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;

      const prefersReduced =
        window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
      const behavior = prefersReduced ? "auto" : "smooth";

      if (href === "#top") {
        if (getRoute() !== "home") {
          return;
        }
        event.preventDefault();
        window.scrollTo({ top: 0, behavior });
        if (window.location.hash !== "#top") {
          window.history.pushState(null, "", "#top");
        }
        return;
      }

      const id = decodeURIComponent(href.slice(1));
      const destination = document.getElementById(id);
      if (destination) {
        event.preventDefault();
        destination.scrollIntoView({ behavior, block: "start" });
        if (window.location.hash !== href) {
          window.history.pushState(null, "", href);
        }
      }
    };

    document.addEventListener("click", handleHashLinkClick);
    return () => document.removeEventListener("click", handleHashLinkClick);
  }, []);

  if (route === "not-found") {
    return (
      <Suspense
        fallback={<div className="min-h-[100svh] bg-[#0b0e13]" aria-busy="true" />}
      >
        <NotFoundPage />
      </Suspense>
    );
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
        <Navbar route={route} />
        <main id="main">
          {route === "organisers" ? (
            <Suspense
              fallback={
                <div className="min-h-[60svh] bg-[#0b0e13]" aria-busy="true" />
              }
            >
              <OrganisersPage />
            </Suspense>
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
        <MobileBottomDock route={route} />
        <OrbitalScrollTop />
      </div>
    </ClickSpark>
  );
}
