# MoonHack 2.0 — Website Task Tracker

Based on **Dr. Latika Jindal's** task list for **MoonHack 2.0** (`Moonstone 2027 · Medicaps University, Indore`).  
Last audited against codebase: **31 Dec 2026**.

> **Legend**
> - `[x]` **Done** — Implemented and live in the repo
> - `[ ]` **Remaining** — Still needs to be done
> - `[~]` **Partial / Needs Confirmation** — Built, but has a mismatch or missing piece
> - `[—]` **Deferred / Not Applicable Yet** — Doesn't make sense to build right now (waiting on external team/info)

---

## Quick Overview

| Category | Status | Notes |
| --- | --- | --- |
| **Part A (Must Fix — 7 items)** | **7 / 7 Done** | Ready to share for Ma'am's review. |
| **Part B (Should Fix — 5 items)** | **3 Done, 1 Partial, 1 Deferred** | OG preview (incl. 1200×630 banner), Favicon, & `moonhack.tech` domain done. Medicaps, Moonstone & Techno Clubs logos added & fixed transparent. Organisers still needs faculty-list check + IG handle. Sponsors deferred until T4 confirms. |
| **Part C (Later — 2 items)** | **1 Done (as requested), 1 Deferred** | Prizes already show "Revealing Soon". Problem statements waiting on T3. |
| **Part D (Small Polish — 5 items)** | **3 Done, 1 N/A / Nuance, 1 Remaining** | `© 2027` kept, Hero badges standardized to `01–05`, About reveal sped up. Alt text on decorative art stays `alt=""`. Manual phone QA remaining. |

---

## Part A — Must Fix Before Sharing Link ✅ (All 7 Done)

- [x] **1. Real registration link**
  - Replaced email link with the Google Form: `https://forms.gle/gvPdDHe2mKYimG7c8`
  - Button label updated to `"Register Your Team"`
  - File: `src/config/moonhackConfig.js` (`EVENT.registerUrl`, `EVENT.registrationsOpenLabel`)

- [x] **2. Registration fee (`₹500 per team`)**
  - Displayed in `RegisterSection.jsx`, `TIMELINE` (28 Dec entry), `RULES` (Rule 03), and `FAQS`
  - File: `src/config/moonhackConfig.js` (`EVENT.fee`)

- [x] **3. Team rules (`3–4 members`, at least `1 girl` per team)**
  - Replaced placeholder text everywhere (`RegisterSection.jsx`, `TIMELINE`, `RULES`, `FAQS`)
  - File: `src/config/moonhackConfig.js` (`EVENT.teamRule`)

- [x] **4. Timeline with dates in "How It Works"**
  - `28 DEC` – Registrations Open
  - `18 JAN · 11:59 PM` – Stage 1 Closes (online idea submission)
  - `21 JAN` – Top 20 shortlisted teams announced
  - `24 JAN` – Shortlisted teams confirm
  - `30 JAN` – MoonHack 2.0 (on campus)
  - File: `src/config/moonhackConfig.js` (`TIMELINE`), `src/components/TimelineSection.jsx`

- [x] **5. Event details**
  - `Sat 30 Jan 2027`, `9 AM – 9 PM (12 hours)`, `MII Seminar Hall + Q Block, Medicaps University, Indore`
  - File: `src/config/moonhackConfig.js` (`EVENT.dateLabel`, `EVENT.timeLabel`, `EVENT.venue`)

- [x] **6. FAQ: "Do I need a complete team before registering?"**
  - Exact copy: *"Yes. Register as a team of 3–4 with your idea at Stage 1. Need teammates? Find them in the participant community before 18 Jan."*
  - File: `src/config/moonhackConfig.js` (`FAQS`)

- [x] **7. Rules updates**
  - Rule `04`: Final submission = **GitHub repository link + PPT + 2–3 min demo video**
  - Rule `05`: **AI tools are allowed but must be declared in your submission**
  - Rule `06`: **College ID compulsory on event day**
  - File: `src/config/moonhackConfig.js` (`RULES`)

---

## Part B — Should Fix (Target: Thu 31 Dec)

- [x] **8. Link preview for WhatsApp / Instagram (Open Graph meta tags)**
  - Added `og:type`, `og:url`, `og:title`, `og:description`, `og:image` (`1200×630` banner at `public/assets/og-banner.png`), `og:image:alt`, and full Twitter Card meta tags in `index.html`.

- [x] **9. Favicon (replace default arrow icon)**
  - Custom MoonHack 2.0 SVG logo is live at `public/favicon.svg` and linked in `index.html`.

- [x] **10. Domain (`moonhack.tech`)**
  - Confirmed renewed by Ashutosh.

- [~] **11. Organisers section** *(Built, but needs verification + assets)*
  - `OrganisersPage.jsx` (`#/organisers`), `FACULTY_MENTORS`, `CORE_ORGANISERS`, and `CONTACTS` (with phone numbers) are already built.
  - **Faculty list mismatch — confirm with Ma'am:**
    - Ma'am's message listed: *Dr. Latika Jindal, Prof. Ajaj Khan, Prof. Priyanka Dhasal, Prof. Hemant Pal*
    - Site currently lists (`moonhackConfig.js:321-346`): *Dr. Latika Jindal, Dr. Sonu Kumar, Prof. Hemant Pal, Prof. Shivani Patnaha*
  - **Added & fixed:**
    - Medicaps University, Moonstone 2027, and Techno Clubs logos added to both `Manifesto.jsx` (dark) and `FaqAndFooter.jsx` (cream) with white backgrounds converted to true transparent alpha PNGs so they render cleanly on both light and dark surfaces.
  - **Still missing:**
    - Official Instagram handle/link
    - Written/verbal consent from each student coordinator whose phone/WhatsApp number is shown publicly in `CONTACTS`

- [—] **12. Partners & Sponsors section** *(Doesn't make sense to add yet)*
  - Sponsors aren't confirmed yet by T4, so adding an empty/placeholder section now adds clutter with no value.
  - **Action when ready:** Add GDG logo + confirmed sponsors once T4 gives final approval and logo files.

---

## Part C — Later

- [—] **13. Tracks → Problem Statements** *(Waiting on T3)*
  - Final problem statements (Smart City Indore, Agentic AI, Health, Sustainability, EdTech, Cybersecurity + Open Innovation) are still being finalised by T3.
  - Currently `TracksSection.jsx` cleanly shows *"Problem Statements — Releasing Soon"* before 18 Jan 2027.

- [x] **14. Prizes ("Revealing Soon")**
  - Already kept as `"Revealing Soon"` in both `PERKS` (`03`) and `FAQS` until Ma'am confirms amounts.

---

## Part D — Small Polish

- [x] **Hero emblem card badges standardized (`01`–`05`)**
  - Updated all 5 emblem SVGs (`OrbitEmblem`, `CraterEmblem`, `LaunchEmblem`, `SignalEmblem`, `StarEmblem`) to identical, upright bottom-right `01`–`05` badges.

- [x] **Footer copyright year — kept `© 2027`**
  - Confirmed to keep `© 2027 MoonHack 2.0` since today is 31 Dec 2026 and the event runs in Jan 2027 (`src/components/FaqAndFooter.jsx:25`).

- [—] **Alt text on images** *(Decorative background images intentionally keep `alt=""`)*
  - All decorative lunar background images (`moon-clean.png`, `lunar-horizon.png`, `lunar-about-hills.jpg`, `lunar-timeline-plains.jpg`, `lunar-perks-rim.jpg`) currently have `alt=""`.
  - **Accessibility note:** For purely decorative background art, `alt=""` is actually the **recommended WCAG best practice** (so screen readers don't announce filler). Only meaningful/informational images (logos, banners, organiser photos) should have descriptive alt text.

- [x] **About text word-by-word reveal sped up**
  - Tightened scroll window in `src/components/motion/HighlightPillText.jsx` from `["start 0.85", "end 0.5"]` → `["start 0.92", "end 0.72"]` so the entire statement finishes revealing much faster as you scroll.

- [ ] **Real phone testing (Android + iPhone)**
  - Manual QA on real devices (layout, navbar drawer, sticky cards, form link, contrast) before broadcasting the link publicly.

---

## Doesn't Make Sense / Needs Clarification Right Now

1. **Partners & Sponsors section (#12):** Sponsors aren't finalised yet by T4 — leave it out until logos are confirmed (maybe only add GDG if Ma'am wants a single community partner badge now).
2. **Tracks / Problem Statements (#13):** T3 hasn't sent final problem statements yet — keep the clean `"Releasing Soon"` state.
3. **Faculty Conveners list (#11):** Site currently has *Dr. Sonu Kumar* and *Prof. Shivani Patnaha*, while Ma'am's message names *Prof. Ajaj Khan* and *Prof. Priyanka Dhasal*. Need final confirmed list before changing names.
4. **Alt text on the background images (Part D):** Using `alt=""` on purely decorative background images is intentional WCAG best practice, not a bug. Only add descriptive alt text for meaningful content images (logos, photos, banners).
5. **`og:image` banner (#8):** Waiting on the 1200×630 banner from T6 Design (we can still add `og:title` and `og:description` right away while waiting).
6. **Student coordinator phone numbers (#11):** Confirm everyone listed in `CONTACTS` agreed to have their phone/WhatsApp number publicly visible.
