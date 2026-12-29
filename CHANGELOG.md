# Changelog

## 2026-12-29 — Release security and regression alignment

- Update the production dependency lock to remediate current Next.js, semver, and source-map-js advisories. Align the account refresh regression to the existing automatic visibility refresh and single-flight behavior, without restoring the removed button.

## 2026-12-29 — Website sign-in settings

- Website sign-in respects backend policy for both methods, password-only, or OTP-only across all shared authentication panels; stale choices recover to current methods.

## 2026-10-29

### Changed

- Remove the manual account refresh control. Reload account summaries when the page becomes visible and after account actions, and show account and booking actions as full-width rows.

## 2026-10-28

### Documentation

- Correct stale account guidance to describe implemented full and split wallet checkout under backend capability switches. Refund history readers do not grant spending permission.

## 2026-10-26

### Changed

- Add explicit owner wallet review and full/split purchase confirmation through the secure BFF, wallet intent before monetary checkout, and account recovery to existing plans. Preserve backend full prices and included membership benefits.
- Display safe actual-return summaries and cancellation holds; protect newly established sessions from late anonymous 401 responses. Add a disposable PostgreSQL/BFF journey gate; no deployment or live provider acceptance is claimed.

- Validate and display optional safe source-refund progress, with mixed English/Arabic presentation and narrow RTL coverage. Preserve default-off spending capabilities and owner privacy.

## [2026-10-22] Customer wallet management and refunds

- Add Account → Wallet with exact available/reserved/total credit, activity, live holds and private refund history. Customers can request booking refunds and explicitly consent to eligible wallet credit before approval. Preserve unavailable balances, frozen choices, English/Arabic layouts and the existing secure BFF session boundary. Public split checkout remains disabled.

## [2026-10-16] Customer wallet schema foundation

- Mirror additive backend wallet summary, activity and refund destination definitions. No wallet checkout, BFF or membership wash behavior change in this stage.

## [2026-10-03] Dependency security refresh

### Security

- Updated Next.js to the patched 16.3 release line and refreshed Nx and compatible transitive
  dependency overrides for current security advisories.
- Scoped the blocking CI audit to shipped production dependencies so an unpatched advisory in the
  ESLint-only dependency tree does not prevent lint and release regression checks from running.

## [2026-10-03] Booking time display

### Changed

- Schedule hour buttons, quarter-hour options, and booking summaries now show localized 12-hour
  times with AM/PM while API slot values remain unchanged.

## [2026-09-20] Configurable zone minimum spend

### Added

- Booking Location now explains each selected zone's backend-configured minimum order and
  below-threshold service-area charge in English and Arabic.
- Pay & Confirm shows an applied surcharge as a separate line and requires an explicit customer
  acknowledgement before the booking request can be submitted.
- Ordinary quotes use the backend-resolved surcharge; no zone or amount is hardcoded in the page.

### Changed

- Membership booking-options currently report minimum-spend pricing as disabled, so membership
  redemptions do not show, confirm, or pay the surcharge. The backend can re-enable it later.

## [2026-08-28] Related repository map for agents

### Changed

- Added the three related repositories, their responsibilities, known local paths, and links to their root instructions. Clarified active checkout selection, missing path recovery, and task scope across repos.

## [2026-08-28] Agent context domain refinement

### Changed

- Shortened general agent context and separated booking and membership guidance from store checkout. Centralized BFF, authentication, account, and CSP rules, with shared contract, service area, locale, and accessibility references.

## 2026-08-28 Canonical AI context and scoped guidance

* Made AGENTS.md the canonical context and moved detailed guidance into linked route, component,
  and shared helper guides. CLAUDE.md files now import their sibling AGENTS.md.
* Updated service eligibility to include the backend Qatar territorial sea boundary, documented the
  actual public schema source and BFF configuration compatibility, and listed the verified Nx targets.
  Removed automatic commit, push, merge, and deployment instructions.
* Application code, customer contracts, configuration, and deployment state were not changed.

## 2026-08-28 Timetable refresh after cancellation

* Refresh Schedule availability on visible tab return, browser history restoration, and clicking the
  selected date, so cancelled bookings do not leave old occupied slots on an open page.
* Coalesce restoration events into one request without adding interval polling. Preserve the existing
  expired selection recovery through Location and backend ownership of duration and slot boundaries.
* Add browser regressions for released slots, request coalescing, expired selections, and the existing
  mobile hour picker. Browser fixtures isolate customer APIs and block external requests.

## 2026-08-17 — Service-zone pricing at location and checkout

### Changed

- Added bilingual, accessible notices on booking and store Location steps when the selected pin has an
  additional service-zone charge.
- Added a separate service-zone line to ordinary, membership, loyalty, and store checkout totals; the
  charge remains payable outside membership, loyalty, and promotional coverage.
- Upgraded booking quotes, store pricing, public types/schema, and the development mock to immutable
  pricing v2 with stale-price reconfirmation and separate product/base-delivery/zone components.

## 2026-08-12 — Direct language switching and featured popular service

### Changed

- Moved the mobile language switcher out of the navigation drawer and into the global header so
  customers can switch English and Arabic without opening a menu.
- Strengthened Deep Bubble's Popular treatment with a shared high-contrast badge and cyan card
  emphasis across the homepage and booking service selector.

## 2026-08-06 — Conversion-focused loyalty modal

- Replaced the standalone homepage loyalty card and booking promotion banner with a shared bilingual
  reward modal anchored to Services, booking, and the customer Rewards tab.
- Added a once-per-session Services engagement trigger plus voluntary booking/account triggers, with
  clear same-service/class rules, base-wash scope, non-expiring progress, and outcome-focused CTAs.
- Preserved inline account progress, reward history, checkout selection, payable extras, paused states,
  keyboard focus trapping/restoration, mobile reflow, RTL, and reduced-motion behavior.

## 2026-08-05 — 5+1 wash loyalty experience

- Added an active-only bilingual landing conversion section, accessible five-wash meter, and booking CTA.
- Added account Rewards navigation, overview status, per-service/class progress, available balances,
  paused messaging, history, and matching booking actions.
- Added per-car checkout progress and automatic reward selection with opt-out, promo exclusion, and clear
  base-wash versus add-on/product pricing, plus same-origin mock and public-contract parity.

## 2026-08-05 — OTP-verified forgot password

- Split password recovery into an OTP identity-verification step followed by a separate new-password
  step with confirmation and accessible validation feedback.
- Replaced the temporary full customer login used by recovery with a one-time reset grant held only in
  component memory; the customer signs in normally after the password changes.
- Updated the development mock, same-origin session verification, Arabic localization, and auth
  regression contracts to mirror the backend recovery lifecycle.

## 2026-08-02 — Unified membership checkout and early coverage guidance

- Replaced the membership-only yes/no product question with the same automatically opened,
  dismissible product modal used by ordinary booking checkout.
- Kept product-free membership confirmation immediate while sending any selected products through
  the existing product-only payment path.
- Moved authoritative service-area and dispatch-zone validation into the Location step, preventing
  unsupported locations from advancing and showing a localized, actionable informational snackbar
  that stays visible at every scroll position.
- Kept covered locations with no free slots distinct so customers can continue to Schedule and
  choose another day.

## 2026-08-02 — Membership vehicle entry fix

- Reduced new membership vehicle entry to the plate number; the membership still supplies the
  eligible sedan/SUV type automatically.
- Replaced the reused booking-level vehicle idempotency key with an internal payload-scoped key, so
  retries remain duplicate-safe while a different plate creates a distinct vehicle command.
- Prevented the single-saved-vehicle auto-selection from overriding an explicit “Add a different
  vehicle” choice.
- Added unit and browser regression coverage for plate-only requests and consecutive vehicle saves.

## 2026-08-02 — English/Arabic localization hardening

- Moved account deletion, legal chrome, membership validity/actions, generated location labels,
  booking/store validation, navigation descriptions, language controls, and page metadata into the
  shared English/Arabic localization catalogs.
- Made Qatar day pickers, membership expiry dates, and generated metadata respect the active locale;
  authored customer, service, product, and policy content remains verbatim.
- Expanded the localization release contract to reject untranslated dynamic labels, conditional
  branches, runtime errors, controlled state messages, accessible copy, and static English metadata.

## 2026-08-01 — Zone-aware customer availability

- Added coordinates and the server-owned opaque dispatch-zone version to regular availability,
  membership booking options, quote, confirmation, and rescheduling contracts.
- Kept fleet details private while showing distinct localized states for an uncovered location and a
  covered zone with no available time; changing location now refreshes zone-specific slot capacity.
- Updated the development mock and browser/contract coverage to prove that capacity never leaks across
  zones and stale versions fail closed, without contacting shared services or deploying the website.

## 2026-08-01 — Membership-first customer booking

- Replaced service selection for authenticated membership customers with a four-step
  Vehicle → Location → Schedule → Products & confirm flow inside the existing `/book` wizard.
- Added exact sedan/SUV vehicle filtering, owner-scoped server booking options, and private
  00:00–05:00 midnight membership slots; public availability can no longer expose midnight times.
- Added an explicit optional-product decision: product-free membership bookings confirm immediately,
  while product bookings open checkout for the product total only.
- Aligned the development mock, English/Arabic RTL copy, accessibility semantics, TypeScript API
  contracts, and release tests while preserving the ordinary service booking and quote flow.

## 2026-07-31 — Repository guidance synchronized

- Updated `CLAUDE.md` and `AGENTS.md` to match the current authenticated store-checkout contract,
  same-origin HttpOnly BFF boundary, and production configuration safeguards.
- Documented booking-reference-first sorting, booking search and lifecycle filters, duplicate-safe
  cancellation updates, vehicle-specific sedan/SUV duration, and accessible top snackbars as durable
  customer behavior.
- Added current Next.js/Nx workflow, contract-copy, test-isolation, localization, accessibility, and
  release-gate guidance without changing or deploying customer-facing code.

## 2026-07-28 — Customer booking UX and consistent top snackbars

- Added duplicate-safe cancellation progress and immediate booking-card updates so customers always see when an online cancellation is processing and complete.
- Added booking-number-first sorting, search, and lifecycle filters to customer booking history.
- Corrected service-card timing to use the selected sedan or SUV duration instead of always displaying the sedan duration.
- Standardized customer action errors as accessible, dismissible top snackbars across booking, authentication, memberships, store checkout, saved locations, notifications, reviews, and account deletion.
- Initialized the customer website as an Nx workspace while preserving its existing Next.js targets.

## 2026-07-26 — Favicon uses the real brand mark

- Replaced the unused placeholder `public/favicon.svg` (an abstract shape that was never actually wired into `<head>`) with `app/icon.png` and `app/apple-icon.png`, cropped from the real logo's car+bubble icon mark. Next.js's file-based icon convention now auto-generates the correct `<link rel="icon">` and `<link rel="apple-touch-icon">` tags.

## 2026-07-26 — Branded 404 page

- Added `app/not-found.tsx` with the site's own header, footer, and bilingual copy. Unmatched routes previously fell through to Next.js's bare unstyled default 404; the branded page still returns a correct HTTP 404 status.

## 2026-07-25 — Accessibility validation closed out (MAD-61)

- Confirmed the full automated release gate green: axe-core WCAG A/AA scans across `/`, `/store`, `/book`, `/memberships`, `/privacy`, `/terms`, `/account-deletion`, plus 320px reflow and reduced-motion checks on core pages.
- A manual VoiceOver/TalkBack walkthrough is not a product requirement; the automated suite above is now the full MAD-61 release gate.

## 2026-07-25 — Footer social logos (MAD-101)

- Replaced footer Instagram/TikTok alt-text placeholders with visual logos while preserving localized non-visual link labels.

## 2026-07-25 — Saved location defaults store checkout (MAD-105)

- Store checkout now prefills the customer's saved location the same way the booking flow does, applying the full Blue Plate and coordinate snapshot.
- Manual location changes correctly detach the saved-address selection instead of silently reapplying it.

## 2026-07-25 — Account status message auto-dismiss (MAD-100)

- Non-danger account-page status messages now auto-dismiss after ten seconds.
- All status/error banners expose an accessible manual dismiss control.

## 2026-07-25 — Explicit refresh controls (MAD-99)

- Added an accessible, busy-aware manual refresh control that reloads every authoritative customer collection rather than only resetting local UI state.

## 2026-07-25 — Checkout hierarchy and notification routing fixes (MAD-18, MAD-58)

- Reordered store checkout so the order summary appears before delivery details, and hid the compact pre-review summary on the final review step.
- Corrected the store-order notification contract to route to order history instead of active checkout.

## 2026-07-24 — Landing release-gate hardening

- Updated the pinned PostCSS override to a patched release, clearing the blocking dependency audit advisory without downgrading Next.js.
- Isolated the HttpOnly session-boundary integration check from developer environment files so it always uses its in-process mock and never contacts a shared backend.

## 2026-07-24 — Truthful store payment redirect state (MAD-53)

- Kept store checkout locked in a dedicated secure-payment redirect state until provider navigation takes over.
- Prevented the saved-order and retry-payment warning from appearing while SkipCash navigation is still active.
- Restored fail-closed checkout URL validation and releases the navigation lock when browser back/forward cache restores the checkout.

## 2026-07-23 — OTP resend countdown

- Added a localized 30-second resend countdown to registration, direct OTP sign-in, and password recovery.
- Kept the resend action disabled during the cooldown and explicitly tells the customer when a new code can be requested.
- Replaced obsolete provider-specific SMS/Twilio copy with a transport-neutral verification-code contract that remains accurate for WhatsApp or Telnyx.
- Added browser coverage for the disabled countdown and enabled post-timeout state without contacting an OTP provider.

## 2026-07-23 — Purchase-specific payment returns and Store Orders

- Added a customer Store Orders account section with owner-scoped order, delivery, and payment status.
- Routed SkipCash returns to the matching booking, membership, or store-order account section and verify the authoritative payment result after the redirect.
- Removed revenue recognition, deferred balances, accounting status, and accounting codes from customer API contracts and account screens.

## 2026-07-22 — Customer financial lifecycle clarity (MAD-92)

- Added localized booking lifecycle summaries that distinguish immutable fulfillment revenue from cash refunds and recognized-revenue reversals.
- Added membership released-revenue and remaining-deferred-value summaries sourced only from backend financial facts.
- Updated the shared public API contract and customer types without exposing internal journal data or recalculating accounting values in the browser.

## 2026-07-19 — Direct post-service customer reviews (MAD-71)

- Added a noindex, mobile-first review page opened from an owner-reauthorized opaque notification link.
- Added native keyboard-accessible star selection, optional 2,000-character notes, skeleton/error/expired/sign-in/submitting/submitted states, and complete English/Arabic RTL copy.
- Added contract and browser evidence for authenticated one-use submission, WCAG A/AA automation, 320px viewport containment, and pending-moderation confirmation.

## 2026-07-19 — Mobile time-picker viewport containment (MAD-69)

- Moved quarter-hour option popovers to a document-level portal and clamp them inside the current viewport on every open, scroll, and resize.
- Added right-edge, left-edge, bottom-edge, and large-text positioning regressions while preserving outside-click, Escape, selection, and focus restoration behavior.

## 2026-07-19 — Hosted web security policy cleanup (MAD-64)

- Removed the unsupported `browsing-topics` Permissions-Policy feature that generated browser warnings.
- Limited `upgrade-insecure-requests` to enforced CSP, avoiding a misleading no-op directive during report-only observation while preserving it for release enforcement.
- Removed the app-level `X-Frame-Options` duplicate after hosted verification showed nginx already owns that compatibility header; enforced CSP continues to deny framing.
- Added executable policy-mode regression coverage and retained the bounded CSP reporting endpoint.

## 2026-07-18 — Reschedule modal matches booking-flow time selection

- Replaced the account reschedule modal's date input and flat slot list with the booking wizard's day-pill strip, availability skeleton grid, and hour-pill `HourSlotPicker` quarter-hour popover.
- Past quarter-hours and unavailable slots now render visibly disabled in the reschedule dialog, matching the booking flow, and Escape closes an open time popover before closing the dialog.

## 2026-07-18 — Returning-customer SMS OTP sign-in (MAD-78)

- Added direct SMS-code sign-in for returning customers without requiring a password reset.
- Kept registration and authentication OTP purposes isolated and updated customer auth copy from WhatsApp to Twilio SMS.

---

## [2026-07-18] — Bilingual legal, privacy, and account deletion (MAD-60)

- Published owner-approved English/Arabic Privacy Policy and Terms from one paired, versioned `2026-07-18-v1` source for Bubble It Cars Washing LLC, CR 182268.
- Added canonical privacy, terms, and account-deletion pages, footer links, robots/sitemap entries, metadata, and store privacy/data-safety declarations for the approved domains.
- Added authenticated one-use customer data export and fresh-OTP permanent deletion UI through the same-origin HttpOnly BFF, including session-cookie expiry after deletion.
- Added contract, link, RTL, build, and automated WCAG A/AA browser gates for every new public surface.

## [2026-07-17] — Web security policy and token boundary (MAD-64)

- Added request-specific CSP nonces with an explicit report-only-to-enforced rollout mode, allowlisting only the same origin, OpenStreetMap tiles, and Nominatim required by current customer flows.
- Added a bounded CSP-report endpoint that records redacted directive/origin/path evidence without query strings.
- Added HSTS, Permissions-Policy, cross-origin isolation, framing, MIME, and referrer headers and removed the framework disclosure header.
- Kept authentication behind the same-origin HttpOnly BFF, enforced the approved 21-day fallback session lifetime, and added executable header, CSP/XSS, CORS, and session-boundary release gates.
- Hosting report-only observation and enforced hosted-header verification remain release evidence; no deployment was performed.

## [2026-07-17] — Critical-flow accessibility gates (MAD-61)

### Added
- Added a localized coordinate-entry alternative for booking and saved-location maps so customers can select a pin without pointer gestures or geolocation permission.
- Added blocking axe WCAG A/AA browser checks for home, store, booking, and membership release surfaces, plus static contracts for map input, time-picker focus restoration, and reschedule-dialog focus containment.

### Fixed
- Reschedule dialogs now receive and trap focus, close with Escape, lock background scrolling, and restore focus after dismissal.
- Time option popovers restore focus after selection or Escape.
- Fixed invalid QR placeholder ARIA, membership-list semantics, and automated contrast failures on home and membership controls.

### Remaining
- ~~Release-like VoiceOver and TalkBack walkthrough evidence remains required before MAD-61 is marked Done.~~ Superseded 2026-07-25: not a product requirement; see the MAD-61 close-out entry above.

## [2026-07-17] — Arabic localization and RTL customer journeys (MAD-59)

### Added
- Added server-derived Arabic document language/direction, persistent language selection, and localized release-critical booking, store, membership, account, authentication, notification, validation, policy, and accessibility copy.
- Added locale-aware QAR formatting, an RTL/localization contract gate, and an Arabic browser journey covering persistence, form errors, cart, checkout, and account recovery.

### Changed
- Replaced LTR-specific layout assumptions with logical/directional behavior and preserved customer names and user-created service or product names exactly as authored, including English content.

### Verification
- Passed 59/59 tests, lint, an isolated production build against a deliberately unreachable loopback customer API, and whitespace validation without contacting a shared backend or provider.

### Remaining
- Professional Arabic product-copy review is still required before MAD-59 is marked Done.

## [2026-07-16] — Customer notification inbox and safe browser delivery (MAD-58)

### Added
- Added a localized account notification inbox, permission education, optional browser push registration, foreground refresh, background system alerts, and terminated-state notification opening.
- Browser taps ignore provider-supplied links and enter through an authenticated notification ID that the backend resolves only after rechecking notification and target ownership.
- Logout detaches only the current browser subscription; the backend retains other customer devices and uses transactional WhatsApp/SMS as the critical fallback when push cannot deliver.

## [2026-07-16] — Browser release and request-correlation gates (MAD-63)

### Added
- Added blocking landing CI for lint, contract/regression tests, production build, and Playwright catalogue/checkout outage fault injection.
- The customer BFF now forwards one safe `X-Request-ID`, returns the authoritative backend ID, and includes it in customer-visible API recovery messages.
- CI now blocks on moderate dependency advisories; the vulnerable nested PostCSS and JS-YAML versions are pinned to patched releases.

## [2026-07-16] — Honest store outage and API contract (MAD-62)

### Added
- Added the byte-identical backend-owned `public-contract-v1` JSON Schema and consumer tests for enums, fields, nullability, errors, pagination, mock parity, and forced catalogue outage.

### Fixed
- Booking account UI now covers `driver_accepted`, `phone_confirmed`, and `refund_requested`, plus every backend vehicle type.
- Store catalogue and checkout now start empty, accept only integer server product IDs, remove stale/synthetic cart lines after a verified fetch, and show explicit retry UI when live products cannot be verified.
- The development API now returns 404 in production instead of exposing mock catalogue or payment state.

## [2026-07-15] — Large membership validity windows (MAD-33)

### Fixed
- All 24-wash plans now display and simulate 180-day validity; all 48-wash plans display and simulate 365-day validity across every plan family.
- Membership cards and the confirmation dialog consume each plan's API validity instead of hardcoded 30-day copy.

## [2026-07-15] — Store price reconfirmation (MAD-49)

### Fixed
- Checkout now sends the exact QAR minor-unit cart reviewed by the customer and verifies the created order still matches before starting payment.
- A server price or delivery-fee change replaces the review with the versioned authoritative total and requires a second explicit confirmation.
- The development simulator mirrors the conflict-before-reservation contract, and stock or availability failures cannot advance to payment.

## [2026-07-15] — Authenticated store checkout contract (MAD-48)

### Fixed
- Removed the broken guest checkout claim and now require sign-in or OTP-backed account verification before order review and creation.
- Preserved the browser cart across mid-checkout authentication while binding saved pending orders to their server-issued customer owner.
- Discarded cross-customer pending checkout details without clearing the cart, and mirrored the 15-minute reservation expiry in the development simulator.

## [2026-07-15] — Versioned booking cart confirmation (MAD-42)

### Fixed
- The final booking summary now renders server-quoted service, add-on, product, promo, and membership totals and submits the exact quote ID/version instead of combining server and browser calculations.
- Eligible membership washes are preselected but explicitly controllable per car; add-ons, products, and uncovered cars remain visibly payable.
- Expired or contested quotes return the customer to a fresh authoritative price instead of creating or paying a mismatched booking.

### Added
- Added the versioned quote contract to the customer client and development simulator, with deterministic contract tests for per-line membership choice and product-inclusive totals.

## [2026-07-15] — Authoritative booking and payment UI states (MAD-53)

### Fixed
- Quote timeout or server failure now blocks the final summary and submission with an explicit quote retry instead of falling back to client-calculated confirmation data.
- A saved payable booking is presented as payment pending until the server reports `paid`; membership-covered, paid, retryable, and reconciliation states now use distinct truthful headings, copy, and actions.
- Missing, blank, insecure, or protocol-relative checkout URLs fail closed and preserve the same saved booking for payment retry.

### Added
- Added deterministic state-contract tests for quote failure, provider unavailability, null checkout URL, membership coverage, paid success, and reconciliation behavior.

## [2026-07-14] — HttpOnly customer sessions and recovery (MAD-54)

### Security
- Customer API traffic now passes through a same-origin BFF that keeps the backend bearer token in an HttpOnly, Secure-in-production, SameSite=Lax cookie; bearer tokens are no longer exposed to JavaScript, localStorage, or direct browser requests.
- Cross-site mutations are rejected, upstream 401 responses clear the server-owned session, and password recovery revokes the temporary and all other sessions before requiring a fresh sign-in.

### Fixed
- Session loss preserves the intended path, renders a clear sign-in state, and never automatically replays an interrupted mutation.

---

## [2026-07-14] — Non-enumerating customer auth continuation (MAD-56)

### Security
- Phone discovery no longer branches on registration or password state. Every valid phone receives the same method chooser for password sign-in, account creation/claim, or OTP recovery.
- The development mock mirrors the generic, non-cacheable continuation and does not read customer state.

---

## [2026-07-14] — Purpose-bound customer OTPs (MAD-55)

### Security
- Registration and password-recovery requests now send an explicit OTP purpose, and the development mock enforces the same single-purpose consumption contract as the backend.
- API errors preserve `Retry-After` so throttled customers see the remaining wait instead of an indefinite retry message.

---

 ## [2026-07-14] — Qatar-wide service-area enforcement

### Changed
- Booking availability now validates the selected map pin against the backend's versioned Qatar land boundary; quote and booking creation carry the same boundary version.
- Store checkout validates the delivery pin before reserving stock, and saved locations require a confirmed coordinate.

### Fixed
- Spoofed Qatar address labels, offshore pins, stale saved-address eligibility, and replayed boundary versions now produce recoverable location errors instead of proceeding to capacity, stock, or payment.

---

## [2026-07-14] — Authoritative booking duration contract (MAD-68)

- Availability now supplies a versioned `duration-v1` snapshot; the booking wizard carries that version through quote and commit and will not confirm without an authoritative quote.
- Stale timing is handled separately from fleet-capacity conflicts: the wizard reloads availability and asks the customer to review the updated time.
 - Confirmation displays the backend’s total duration and each service/add-on timing contribution, including add-ons that add no operational time.
 - The development mock implements the same deterministic version, stale response, accepted snapshot, and contribution rules as Laravel.
 - Added the byte-identical cross-repository contract vector at `docs/contracts/duration-v1.json`.

---

## [2026-07-13] — Production audit hardening (build guard + security headers)

### Fixed
- Production builds now fail fast when `NEXT_PUBLIC_API_BASE` is unset, so a deploy can no longer silently fall back to the in-repo mock API and take fake bookings/payments. The mock stays a development-only fallback.

### Added
- Baseline security headers via `next.config.mjs`: `X-Frame-Options: SAMEORIGIN`, `X-Content-Type-Options: nosniff`, and `Referrer-Policy: strict-origin-when-cross-origin`.

---

## [2026-07-12] — Unified customer journeys and mobile commerce polish

### Added
- **Store discovery and mini-cart** — the store now includes search, category filters, aligned responsive product cards, inline quantity controls, a fixed View cart / Checkout footer, and a smooth accessible mini-cart with line totals and subtotal.
- **Three-step guest checkout** — store purchases now use Location → Contact → Review, support guest checkout without account creation, validate Qatar phone numbers, and preserve a clear future OTP verification point.
- **Account dashboard** — `/account` now provides an overview, upcoming booking, active membership, saved vehicles, quick actions, rebooking, cancellation, membership redemption/renewal, and vehicle removal.
- **Membership purchase confirmation** — choosing a membership opens a review dialog with scope, vehicle, washes, validity, per-wash price, and total before any request is sent.
- **Membership skeletons** — membership plan cards reserve their final responsive layout while pricing loads.

### Changed
- **Qatar address capture** — booking and store checkout location steps now support current location, manual map pinning, and a Qatar address card with mandatory building number plus optional zone, street, area, and extra details.
- **Historical customer-session baseline (superseded by MAD-54)** — customer auth previously mirrored bearer tokens into a script-readable SameSite cookie; MAD-54 replaced this with the server-owned HttpOnly BFF session above.
- **Phone input constraints** — login, signup, and guest checkout phone fields now accept only eight local Qatar digits and open a numeric keypad on mobile.
- **Stale booking timing reset** — restored booking pages clear old selected slots and return customers to the location step before they reselect availability.
- **Single booking flow** — all standard and membership actions now enter `/book`; legacy `/book/membership` URLs redirect to the standard wizard.
- **Automatic membership coverage** — the Pay & Confirm step detects eligible memberships through the server quote, applies coverage automatically, shows remaining washes, and removes the confusing opt-out path.
- **Products with covered washes** — customers can add physical products even when a membership covers the wash; only those products remain payable.
- **Dynamic final action** — the booking CTA now reads Confirm booking, Pay for products, or Confirm & Pay according to the server-backed payable state.
- **Booking progress and motion** — booking uses the same segmented progress treatment as store checkout, focuses the plate field after service selection, keeps its action footer viewport-fixed, and jumps immediately to the next step without a long scripted scroll.
- **Product upsell clarity** — the confirmation-step trigger now says Add products to your booking, opens the picker once, and uses a slower eased modal entrance.
- **Navigation architecture** — desktop and mobile navigation now center Services, Memberships, Store, Account, and one primary Book a Wash action.
- **Accessible account navigation** — account tabs use full ARIA tab semantics and keyboard navigation without horizontal clipping.

### Fixed
- **Cart hydration and overlay state** — saved cart restoration no longer causes hydration mismatch, and closed cart backdrops cannot leave a dark tint or intercept clicks.
- **Header CTA visibility** — the account Book a Wash action now has explicit high-contrast colors instead of rendering blank on white.
- **Fixed booking actions** — page-enter transforms no longer change the containing block for the fixed booking footer.
- **Account accessibility** — removed duplicate page headings, added contextual control names, consistent focus rings, inert hidden navigation, accessible loading states, and 44px touch targets.
- **Local development origin** — `127.0.0.1` is allowed in Next.js development so interactive pages and API-backed content load correctly.

### Removed
- **Customer-facing inventory counts** — product cards and checkout errors now communicate availability without exposing exact stock quantities.
- **Parallel membership redemption wizard** — customer-facing membership booking links no longer create a separate journey.

## [2026-07-11] — Booking flow loading and clarity

### Changed
- **Layout-preserving loading** — services, availability slots, booking products, and membership booking data now use responsive skeleton states instead of blank areas or loading text.
- **Calmer vehicle guidance** — service selection uses a slower eased scroll that finishes with the plate and saved-car controls clear of the fixed action bar.
- **Clear next action** — after service selection, the saved-car and plate area receives a subtle highlight and contextual hint that clears as soon as the customer selects or enters a vehicle.
- **Clearer service cards** — descriptions can use three lines and price/duration stay aligned to the bottom of every card.
- **Professional product modal** — optional booking products now open in a centered, responsive e-commerce modal with a stable internal product grid, larger imagery, clear quantity controls, a persistent selection total, focus trapping, and reliable page scroll locking.
- **Visible product opportunity** — the confirmation step now presents booking products as a polished “Enhance your booking” card with a shopping icon, recommendation badge, stronger commerce copy, and a short two-cycle attention pulse that respects reduced-motion preferences.

### Fixed
- **Returning customer login** — existing customers now go directly to password sign-in instead of being asked to claim/register the same account again. The mock API now returns both `registered` and `has_password`, while the client safely treats older responses without `has_password` as returning accounts.
- **Selected time feedback** — an hour pill now displays the selected quarter-hour rather than reverting visually to `:00`.
- **Complete booking total** — the summary total includes physical booking products as well as services, add-ons, discounts, and membership pricing.
- **Stable product selection** — changing a product quantity no longer moves the modal or scrolls the booking page, because the dialog now renders through a document-level portal.
- **Vehicle wording** — the multi-vehicle action now says “Add another vehicle.”

---

## [2026-07-11] — Mobile-first booking flow

### Changed
- **Compact service selection** — mobile booking now shows two service cards per row, keeps SUV / 4-Wheel first, and guides customers to saved-car or plate selection after choosing a service.
- **Persistent actions** — standard and membership bookings now use fixed, safe-area-aware action bars so Continue and Confirm remain reachable without scrolling.
- **Responsive extras** — service add-ons and physical booking products use compact layouts, accessible 44px controls, thumbnails, and overflow-safe mobile behavior.

### Removed
- **Customer bus availability card** — dispatch capacity remains enforced by the backend without exposing operational bus counts in the booking flow.

---

## [2026-07-11] — Booking product add-ons

### Added
- **Products in the booking checkout** — customers can add in-stock physical products on the booking confirmation step. Selected products are delivered with the service and included in the booking's single SkipCash payment.
- **Mock parity** — the local customer API reserves selected booking products, releases them on cancellation, and deducts them on mock payment completion.

### Documentation
- `CLAUDE.md` now requires implementation tasks to refresh durable documentation before commit, then verify, push, merge into `main`, and push the target branch.

---

## [2026-07-11] — Quarter-hour picker fallback

### Fixed
- **Hour popover always shows all quarter choices** — each opened hour now renders `:00`, `:15`, `:30`, and `:45` even if an API response omits some quarter rows; missing or unavailable choices remain disabled.

## [2026-07-10] — Quarter-hour booking picker and fleet buffer

### Added
- **Connected hour picker** — customer and membership booking flows group availability by hour and open an anchored picker for `:00`, `:15`, `:30`, and `:45` starts.

### Changed
- **Buffer-aware slots** — availability now keeps the fleet unavailable for the configured post-booking buffer while continuing to show customers the actual service end time.
- **Agent notes** — `CLAUDE.md` now documents the quarter-hour picker and the requirement for the local mock API to mirror production buffer conflicts.

## [2026-07-10] — Booking reliability

### Fixed
- **Booking times now stay on the selected Qatar wall-clock hour** — shared datetime formatting recognizes the timezone-naive timestamps returned by the local mock as Qatar wall-clock values, so confirmations and account cards no longer shift them by the viewer's timezone. Booking and membership payloads now use one shared serializer for the customer API's `YYYY-MM-DDTHH:mm:ss` contract.
- **Saved cars are reused when booking** — selecting a saved-car chip now retains its vehicle ID and sends that existing vehicle in the booking payload instead of creating a duplicate saved car. Editing a vehicle field switches the draft back to a new vehicle safely.
- **Slot availability stays current** — late availability responses from a previously selected day are ignored, and a capacity-conflict retry now reloads availability with the selected services so duration-aware slots remain accurate.
- **Availability now reflects the complete wash cart** — selected add-ons are included when finding a slot, so the times shown match the duration the booking service will reserve.
- **Store payment failures are recoverable** — a created store order and cart are retained when payment setup fails, letting the customer retry payment without creating a duplicate order.

---

## [2026-07-09] — Saved cars: chips in booking, My Cars tab, 6-digit plates

### Added
- **Saved-car chips in the booking wizard** — logged-in customers see their saved cars (filtered to the card's vehicle kind) as selectable chips above the plate field; tapping one fills the plate, type, make, model, and color, so repeat bookings need no typing.
- **My Cars tab on `/account`** — the account page now has Bookings / My Cars tabs; the cars tab lists each saved car by plate (with make/model/color and type badge) and allows removal (cars attached to an active booking are protected by the backend). New EN/AR strings.
- **`deleteVehicle()`** in the API client.

### Changed
- **Plate inputs accept at most 6 digits** — the wizard's car plate field and the membership add-vehicle field are numeric-only, max 6 (Qatar plates); jet ski / caravan registration fields keep free text.

### Notes
- Backend companion (bubbleit-backend): `POST /customer/vehicles` now returns the existing vehicle when the same plate is re-submitted (plates are the car's identity), so wizard-created vehicles no longer duplicate per booking.

## [2026-07-09] — Booking 409s show the real reason

### Fixed
- **Duplicate-booking rejection masqueraded as "no buses available"** — the booking wizard replaced every 409 from booking creation with "That slot was just taken." The backend guard is now vehicle-keyed (same customer CAN book a second car at the same time; the same car cannot be double-booked), and the wizard shows a dedicated message for that case ("One of your cars already has a booking at this time…", EN/AR) while keeping the slot-taken message for genuine capacity 409s.

## [2026-07-08] — Booking times always shown in Qatar time

### Added
- **`lib/datetime.ts`** — shared Qatar wall-clock helpers: `formatQatarDateTime` (renders backend `scheduled_at` verbatim instead of converting to the browser time zone), `qatarSlotMs` (epoch of a Qatar slot for past-slot checks), and `nextQatarDays` (day picker list anchored to Qatar's today).

### Fixed
- **Booking confirmation showed the wrong hour outside Qatar** — the backend returns `scheduled_at` as Qatar wall-clock labeled `+00:00`; the success panel (`BookingWizard`) and My Bookings (`/account`) converted it to the viewer's time zone, so an 11 AM booking displayed as 1 PM on a UTC+2 browser. Both now render Qatar wall-clock for every viewer.
- **Past-slot graying used the browser time zone** — today's slots in the booking wizard and membership redemption flow are now compared against Qatar time (`+03:00`), so slots no longer disable an offset-dependent number of hours too early or too late for viewers outside Qatar.
- **Day picker anchored to the browser's today** — the 7-day date strips in both booking flows now start from Qatar's current date, so viewers in time zones behind Qatar no longer see (and book) yesterday's Qatar date around midnight.

## [2026-07-08] — Bus-aware website slot messaging

### Added
- **Dispatch-aware slot metadata support** — customer availability slot types now accept optional `available_bus_count` and `has_recommendation` fields from the backend.

### Changed
- **Booking wizard schedule step** — after slot selection, the booking flow can show simple fleet-availability messaging such as how many buses are currently available for that time.
- **Customer dispatch messaging** — the website now communicates that final bus assignment is confirmed by the Bubble It team, without exposing bus identity or adding a customer-facing bus selection step.

### Fixed
- **No contract drift in booking submit flow** — the website still sends the same booking creation payload and only renders the new dispatch-aware feedback when the backend includes it.

## 2026-10-28 membership recovery

- Hide wallet payment actions on active or closed memberships and localize missing included wash guidance while preserving support references.

- Replace separate wallet checkout controls with one Complete payment modal, optional exact credit and card remainder. Preserve historical holds and remove payment actions from paid memberships, bookings and orders.
