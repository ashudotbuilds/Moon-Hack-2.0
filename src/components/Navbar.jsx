import { EVENT } from "@/config/moonhackConfig.js";
import StaggeredMenu from "@/components/reactbits/StaggeredMenu.jsx";

const MENU_ITEMS = [
  { label: "Home", ariaLabel: "Go to home section", link: "#top" },
  { label: "About", ariaLabel: "About MoonHack 2.0", link: "#about" },
  { label: "Tracks", ariaLabel: "View hackathon tracks", link: "#tracks" },
  { label: "Timeline", ariaLabel: "View event timeline", link: "#timeline" },
  { label: "Perks", ariaLabel: "View perks and prizes", link: "#perks" },
  { label: "Rules", ariaLabel: "Eligibility and rules", link: "#rules" },
  { label: "Organisers", ariaLabel: "Meet the organisers", link: "#/organisers" },
  { label: "FAQ", ariaLabel: "Frequently asked questions", link: "#faq" },
  { label: "Register", ariaLabel: "Register your team", link: "#register" },
];

const SOCIAL_ITEMS = [
  { label: "Instagram", link: "https://www.instagram.com/moonhack2.0?jplx=ZDNlZDc0MzIxNw==" },
  { label: "Techno Clubs", link: "https://www.instagram.com/medicaps_technoclubs/?hl=en" },
  { label: "Email", link: `mailto:${EVENT.contactEmail}` },
];

export default function Navbar({ route = "home" }) {
  const isOrganisers = route === "organisers";

  const logo = (
    <a
      href="#top"
      className="focus-ring tactile-press pointer-events-auto inline-flex min-h-[42px] items-baseline gap-1.5 rounded-2xl border border-white/10 bg-[#101318] px-4 py-2.5 text-[#f2ede4] transition-colors duration-200 hover:border-white/25"
      aria-label="MoonHack 2.0 Home"
    >
      <span className="font-display text-sm font-bold uppercase tracking-[0.06em] sm:text-[15px]">
        MOONHACK
      </span>
      <span className="font-mono text-xs font-bold tracking-[0.08em] text-[#f07c2e]">
        2.0
      </span>
    </a>
  );

  const actions = (
    <>
      <a
        href={isOrganisers ? "#top" : "#/organisers"}
        className="focus-ring tactile-press hidden rounded-lg px-2 py-1.5 font-body text-sm font-semibold tracking-wide text-[#f2ede4]/90 transition-colors duration-200 hover:text-[#f07c2e] sm:inline-block"
      >
        {isOrganisers ? "Home" : "Organisers"}
      </a>

      <span className="hidden h-4 w-px bg-white/15 sm:inline-block" aria-hidden="true" />

      <a
        href="#register"
        className="focus-ring tactile-press inline-flex min-h-[34px] items-center rounded-xl bg-[#f07c2e] px-3.5 py-1.5 font-body text-sm font-bold tracking-wide text-[#101318] transition-colors duration-150 hover:bg-[#f2ede4]"
      >
        Register
      </a>

      <span className="h-4 w-px bg-white/15" aria-hidden="true" />
    </>
  );

  return (
    <StaggeredMenu
      position="right"
      isFixed={true}
      items={MENU_ITEMS}
      socialItems={SOCIAL_ITEMS}
      displaySocials={true}
      displayItemNumbering={true}
      colors={["#08253a", "#0a4f61", "#f07c2e"]}
      accentColor="#f07c2e"
      menuButtonColor="#f2ede4"
      openMenuButtonColor="#f2ede4"
      changeMenuColorOnOpen={false}
      closeOnClickAway={true}
      headerLeft={logo}
      headerActions={actions}
      headerRightClassName="pointer-events-auto flex min-h-[42px] items-center gap-2.5 rounded-2xl border border-white/10 bg-[#101318] py-1 pl-3 pr-2.5 text-[#f2ede4]"
    />
  );
}
