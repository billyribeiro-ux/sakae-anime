# Flagship websites · Creative plan
15 December 2026 · Planning only

**420 new websites across 21 industries.** Keep motorsport and automotive separate. Finance has equal weight. Every industry gets 20 concepts with different visitor goals. The proposed first review includes 105 websites. These sites count toward the 420. Once all 420 are built and accepted, the existing 4,000-site gallery would reach 4,420.

Open [the workbook](./Flagships-420.xlsx) to filter by industry, review wave, section count, concept or art direction. [Briefs.csv](./Briefs.csv) carries the same 420 briefs in a flat list. Each lead brief has an eight-section storyboard in the workbook. The remaining 399 have an assigned length, creative starting point and visitor task. Their detailed storyboards belong to production.

## Why this mix

The [existing catalog](../../exports/atlas-frontiers/audit/folio/dist/catalog.json) has 4,000 distinct URLs, 40 area labels and 390 distinct theme labels. Each release groups ten websites per theme. A search of area and theme labels for finance, banking, credit, insurance, payments, savings, investment, wallets and ledgers found no matches. That is evidence of a gap in catalog coverage. It cannot rule out a finance element somewhere on a page.

The [Frontiers and Arc page](../../exports/atlas-frontiers/src/lib/Feature.svelte) puts a hero, film and contact sheet on the main path for 1,600 entries. The [Folio template](../../exports/atlas-frontiers/src/folio/Site.svelte) puts chapter controls inside the hero, followed by the studio and film for another 400 entries. Some [originals](../../exports/atlas-web/src/lib/object/Page.svelte) already have four blocks. The creative priority is connecting later sections to the visitor’s earlier decisions.

## Industry lineup

Each row gets five websites in each of the four review waves. The example is the first of 20 different briefs.

| Industry | Lead concept | Visitor outcome |
| --- | --- | --- |
| Finance | Cash calendar | Move a late invoice and export both forecasts |
| Motorsport | Night endurance | Compare two pit windows and replay the finish |
| Automotive | Cabin atelier | Build and save a seating and trim combination |
| Architecture | Courtyard house | Choose a plan and inspect afternoon light |
| Luxury fashion | Runway atelier | Save a complete look for a fitting |
| Hospitality | Island inn | Choose a room and save a weekend itinerary |
| Musicians and drummers | Drum room | Isolate the kick and save a practice loop |
| Film and entertainment | Director’s notebook | Compare a storyboard with the finished sequence |
| Technology | Design review | Resolve a comment through two revisions |
| Aerospace | Earth observatory | Choose an orbital pass and compare seasonal imagery |
| Gaming | Prism orchard | Solve a rotating tile puzzle and share the result |
| Sports and athletes | Track season | Compare race splits and save a finish card |
| Photography | Photo desk | Edit a contact sheet into a printable sequence |
| Beauty and cosmetics | Pigment library | Compare finishes and save a color palette |
| Food and restaurants | Seasonal table | Build a menu around a harvest ingredient |
| Travel and exploration | Slow rail | Sequence stopovers and export a rail itinerary |
| Furniture and interiors | Small apartment | Arrange furniture and save a floor plan |
| Watches and jewelry | Watchmaker | Inspect a movement and save a custom watch |
| Art and museums | Museum after hours | Curate a miniature exhibition around one motif |
| Creative agencies | Brand practice | Compare creative routes and draft a client inquiry |
| Sustainability | River restoration | Choose a habitat project and save a field day |

## Review sequence

Use a full first wave of 105 to compare five choices per industry side by side. The mix below gives each industry five sites of each length over the four waves. It favors longer pieces early so we can identify weak middle sections before producing the rest.

| Wave | Brief IDs in every industry | 5 sections | 6 sections | 7 sections | 8 sections | Sites | Sections |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | 01–05 | 21 | 21 | 21 | 42 | 105 | 714 |
| 2 | 06–10 | 21 | 21 | 42 | 21 | 105 | 693 |
| 3 | 11–15 | 21 | 42 | 21 | 21 | 105 | 672 |
| 4 | 16–20 | 42 | 21 | 21 | 21 | 105 | 651 |
| **Total** | **01–20** | **105** | **105** | **105** | **105** | **420** | **2,730** |

## How sections work together

A section earns its place by answering a different visitor question or supporting a distinct action. Count an opening with substance. Exclude menus, footers, transitions, loading screens, individual slides, playback chapters and duplicated calls to action. A scroll stop alone earns no credit.

- **Five sections** suit a focused decision. Establish the situation, demonstrate the idea, invite a choice, show the consequence and provide a useful result.
- **Six sections** can add context or a comparison that helps the visitor choose.
- **Seven sections** can follow two viewpoints or alternatives before bringing them together.
- **Eight sections** suit a deeper investigation, a hands-on studio, or a story where an earlier choice changes the ending.

These are pacing examples. Vary the order, composition and interaction within an industry. In each set of five, design visibly different openings, such as a working instrument, a short film, a typographic statement, an illustrated map and a human story. If swapping the hero leaves two sites with substantially the same content and experience, revise one before counting it.

### FIN-01 · Cash calendar

A studio owner wants to understand what changes when a client pays late. Use a fictional ledger throughout. No account connection, real payment or financial advice is involved.

| Section | Visitor experience | Connection to the next section |
| --- | --- | --- |
| 1 · Studio cash calendar | See a month of scheduled activity. | Choose a week to reveal its invoices. |
| 2 · Open invoices | Select an unpaid project. | Keep that amount highlighted while expenses appear. |
| 3 · Recurring costs | See which expenses fall in the same week. | Carry the highlighted dates onto a calendar. |
| 4 · Payment dates | Inspect the original payment schedule. | Keep the baseline visible while moving a date. |
| 5 · Delay simulator | Shift one payment using drag or keyboard controls. | The moved entry redraws the projected line. |
| 6 · Balance timeline | Inspect the changed days and their underlying entries. | Pin a day to compare both versions. |
| 7 · Scenario comparison | Read both schedules at the same point in time. | Select the comparison to include in the export. |
| 8 · Export plan | Download both fictional forecasts with assumptions. | Allow a return to the date editor without losing work. |

For **MOT-01**, a highlighted sector becomes a stint chart and an alternate pit-stop replay. For **AUT-01**, a chosen upholstery material appears in changing cabin light and on the saved build sheet. For **MUS-01**, the same four beats connect a live recording, isolated drum stems and a saved practice loop. These are different interactions even when they share a technique.

## Art direction and motion

Use the 20 visual studies as starting points. Each industry explores all 20 once. Change the composition, media, storytelling and controls to fit each brief. The 20 directions sit within ten broader visual families, giving each family 42 proposed sites. Treat these as exploration targets, subject to visual review.

Carry one identifiable detail between adjacent sections. Use a crop, line, timecode, selected object, palette swatch or real user choice. Alternate dense passages with quiet reading space. Try soft 650–950 ms transitions for major changes and shorter feedback for controls. Tune these durations in browser tests. Keep native scrolling responsive and reversible, allow interruptions and avoid forced waits. Reduced motion should show the same relationships and outcomes in settled layouts.

Plan WebGL, Rive, native scroll effects, animated navigation, photographic media, video and DOM animation cues around each site's subject. Give every effect a purpose and a fallback. Reserve demanding rendering for visible content. Provide opt-in sound, captions where needed, usable pause controls and accessible non-drag alternatives.

## What earns a place in the gallery

1. **Coherence.** Each section has a job. The final result refers back to a choice, question or visual introduced earlier. Review every boundary forward and backward.
2. **Function.** Complete the stated visitor task from the opening to the ending. Check saved state, back navigation, empty states and recovery where relevant. Identify simulated services and sample data.
3. **Variety.** Compare the five industry peers together and against earlier waves. Inspect full-page views, motion and interaction separately. Differences limited to names, colors or assets require another design pass.
4. **Evidence.** Plan 1,260 site and viewport combinations across 390×844, 768×1024 and 1440×900. Check zero horizontal overflow, 44×44 px minimum touch controls, layout shift at most 0.05, keyboard access, reduced motion, media loading, console errors and animation cleanup. Capture each section and its transition in both scroll directions. Keep a review record for every site.
5. **Visibility.** Give every finished site a permanent link, thumbnail, full-page preview and filters for industry, section count, art direction and wave. Show all work with review status. Preserve the original gallery and archives.

These are design and testing targets. The current deliverable is a plan. Browser and visual results can only be reported after production.
