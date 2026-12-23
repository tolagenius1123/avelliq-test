# Product Status

Last updated: 2026-12-18. Branch: `dev`.

Read `.claude/rules/rules.md` before starting any task. Those rules are mandatory.

## Summary

| Area | Status |
|---|---|
| Architecture restructure | Done (`d7369b9`) |
| Home page, new Figma design | Done (`e5224a9`) |
| Home page animations (Awwwards style) | Done (`2edf050`) |
| Services page, new Figma design | Done (hero with live search, six-card grid, service CTA modals) |
| Trust & Safety page, new Figma design | Done (`/trust-safety`) |
| Contact Us page, new Figma design | Done (`/contact`, validated form, FAQ preview) |
| FAQs page, new Figma design | Done (`/faqs`, hero illustration, category tabs, four FAQ categories) |
| Remaining pages (Resources) | Not started |
| User Dashboard | In progress (signed-in clients only via `AuthGuard`; data comes from the API): overview (`/dashboard`), Find Care with profile panel (`/dashboard/find-care`) and booking flow (`/dashboard/find-care/[professionalId]/book`), My bookings (`/dashboard/bookings`), Booking details (`/dashboard/bookings/[bookingId]`), Care Requests (`/dashboard/care-requests`) and Messages (`/dashboard/messages/[conversationId]`) done; Payment and Settings not started (no Figma frames seen yet) |
| Professional Dashboard | In progress (signed-in professionals only via `AuthGuard`; the name, profile and jobs come from the API (`GET /v1/professional/bookings`, used by overview, My bookings, Calendar and the message context panel); messages and care requests are live; reviews are live (`features/reviews`: clients rate completed bookings from the booking page, professionals read and reply on `/professional/reviews`); blocked time is live (`/v1/professional/blocked-times`); earnings are live (`/v1/professional/earnings`); membership is live (`/v1/professional/membership`); recent activity on the overview shows the latest three notifications): overview (`/professional`), My bookings (`/professional/bookings`), Calendar with Block Time (`/professional/calendar`), Earnings (`/professional/earnings`) and Care Requests (`/professional/care-requests`) done |
| Admin Dashboard | In progress (signed-in admins only via `AuthGuard`; Figma section `14957:4148`): Users, Professionals, Bookings, Payments and Reviews use the API; the overview (`/admin`), Services, Reports and Contents (`/admin/<name>`) are UI only on sample data in `features/admin/data`. The sample directories use `useSampleDirectory`, which returns the same shape as the API-backed `useAdminDirectory`, so adding an endpoint means swapping that hook. Settings (`/admin/settings`, `15137:13157`) is a validated Formik form with change tracking; Save shows Coming soon until there is an endpoint. Create content, the row actions and Manage team have no design yet |
| Auth screens | Done (`/sign-in`, `/sign-up`, `/forgot-password`, `/reset-password`; clients and professionals sign up with name, email and password only (`SignUpForm`); Formik + Yup, wired to the avelliq-server auth API) |
| Real CTAs, backend | Partial (auth is live against avelliq-server; Sign In and Join as a Professional link to auth; other buttons still show "Coming soon") |

## Stack

- Next.js 16 (App Router, Turbopack), React 19, TypeScript, Tailwind CSS v4
- shadcn/ui on Base UI (`components.json` style `base-vega`). Installed: accordion, alert-dialog, avatar, badge, button, calendar (react-day-picker), card, carousel, checkbox, dialog, dropdown-menu, field, input, input-group, input-otp, label, pagination, popover, radio-group, scroll-area, select, separator, sheet, sidebar, skeleton, slider, tabs, textarea, tooltip
- Forms: Formik + Yup for auth and booking (`src/schemas/validation-schemas.ts`), react-hook-form + zod elsewhere, reusable fields in `src/components/form`
- API: axios (`src/lib/api/api-client.ts`) and TanStack React Query (`QueryProvider` in the root layout, `src/lib/api/query-client.ts`). The API base URL is `NEXT_PUBLIC_API_URL` (`http://localhost:4000` in development)
- Embla Carousel with `embla-carousel-autoplay`
- GSAP 3 (ScrollTrigger, SplitText, `@gsap/react`) and Lenis smooth scroll
- Fonts via `next/font`: Playfair Display (`font-heading`), Montserrat (`font-sans`), Inter (`font-inter`)

## Project Structure

```
src/
  app/
    layout.tsx               root: fonts, metadata template "%s - Avelliq"
    globals.css              theme tokens, Lenis CSS, SplitText mask spacing, intro fallback keyframes
    (marketing)/
      layout.tsx             SmoothScroll > IntroOverlay, AnnouncementBar, SiteHeader, main, CtaBanner, SiteFooter
      page.tsx               home page (composes feature sections)
      services/page.tsx      services page (ServicesCatalog: hero, live search, card grid)
      trust-safety/page.tsx  trust & safety page (hero, framework, screening, safety features, stats, guidelines, support)
      contact/page.tsx       contact page (hero, highlights strip, contact form, contact methods, FAQ preview)
      faqs/page.tsx          FAQs page (hero, category tab strip, one section per FAQ category)
  components/
    ui/                      shadcn primitives only (button has custom variants and sizes)
    form/                    TextInput, SelectInput, PillSearchInput, PillSelect (styled, usable without a form) and react-hook-form bound InputField, SelectField, TextareaField, CheckboxField built on a shared FormField (label, optional marker, description, error, aria wiring)
    layout/                  announcement-bar, site-header, header-actions, main-nav, mobile-nav (Sheet), logo (home link), wordmark (Wordmark and BrandMark SVGs, colored with `currentColor`), site-footer, newsletter-form, cta-banner
    shared/                  Section, SectionHeading (eyebrow or label, title, description, align), HeroTexture, SectionTitle, SectionDescription, EyebrowBadge, UnderlineTabs, PageNavigation, ListFooter, EmptyResults, PhotoCard, CarouselDots, CheckListItem, IconTile, StarRating, CirclePattern, ComingSoonButton
    motion/                  HeroMotion (intro-synced hero entrance), SmoothScroll, IntroOverlay, Reveal, RevealText, ImageReveal, Magnetic, CountUp
  features/
    home/                    components (one file per section plus hero-motion, how-it-works-motion, match-profile-card), data/content.ts
    services/                service-card, service-grid, services-heading, services-catalog, service-search, services-empty-state, service-gallery, service-detail (gallery dialog), service-insight + service-insight-dialog (card CTA modals, data/service-insights.ts), lib/filter-services, data, types
    trust-safety/            hero, framework, screening, safety-features (families and professionals), stats, guidelines, support, feature-card, data, types
    contact/                 hero, highlights, form section, contact-form (client), methods, faq preview, schema (zod), actions (server action), data, types
    faq/                     FaqAccordion (preview and list variants), hero, category nav and section, FAQ_CATEGORIES data (FAQS is the contact preview subset)
    dashboard/               DashboardShell (AuthGuard, sidebar, header) shared by both dashboards, DASHBOARD_NAVIGATION (per role, passed by key), DashboardPage and DashboardPageHeader (use on every dashboard screen), StatGrid and StatCard, client overview cards
    care-request/            care request form (guest and signed-in), Post dialog, client Care Requests page and applicants sheet, shared request sheet and facts, API, hooks, sessionStorage hand-off from the public form
    professional-dashboard/  Job model (the professional's side of a booking), mock activity, earnings totals, calendar helpers, overview cards, job list, schedule board, Block Time dialog, earnings chart and payout cards
    professionals/           shared professional model, PROFESSIONALS mock list, getProfessional, ProfessionalCard, ProfessionalPortrait, ProfileSheet
    find-care/               FindCare page (tabs, search form, filters form and mobile sheet, sort, pagination), search lib, useCareSearch
    bookings/                Booking model, mock bookings, in-memory booking store, pricing, useBookings (mock plus created, resolves statuses), My bookings page and list, Booking details, BookingSummary, WeekCardShell, saved cards
    booking-flow/            four-step wizard (schedule, care, payment, review) plus confirmation, useBookingFlow, schedule and summary helpers
    messages/                Conversations API, live event stream, query cache updates, inbox, conversation, care context, new message dialog (shared by both roles)
    testimonials/            section, carousel, card, data, types
  config/site.ts             site config, ROUTES, MAIN_NAV, FOOTER_NAV, LEGAL_NAV, SOCIAL_LINKS, ANNOUNCEMENT
  hooks/                     use-autoplay, use-carousel-index, use-scroll-lock, use-now, use-filtered-list (filters plus pagination)
  lib/                       utils (cn, getInitials, slugify), gsap (plugin registration), motion (media queries, reveal trigger, intro state, pin helpers)
  assets/
    images/                  home/, services/cards, services/gallery, services/* (dialog images), testimonials/, textures/
    icons/                   Figma SVG icons, social/
    patterns/                circle pattern SVGs
```

## Design System

- Figma file: `https://www.figma.com/design/dVxdWlGsVpYkiB0j8zRASf/Avelliq`
  - Home page frame: node `14148:1346`
  - Hero images: node `14152:3648`
  - Services page frame: node `13620:85`
  - Service CTA modals: `14458:5084` (childcare), `13943:5890` (housekeeping), `13943:5967` (house sitters), `13943:6044` (senior care), `13944:5889` (concierge), `13944:5975` (pet care)
  - Trust & Safety page frame: node `13738:3382`
  - Contact Us page frame: node `13819:2849`
  - FAQs page frame: node `13745:4944`
  - Sign up and sign in section: node `13980:2110`
  - User Dashboard section: node `14483:1068` (overview `14501:5783`, Find Care `14550:5921`, profile panel `14579:4016`, booking steps `14624:7233`, `14625:7750`, `14625:8144`, `14625:8705`, `14625:9085`, Booking details `14625:9595`, My bookings `14682:4545`, Messages `14689:4665`, `14689:4880`, `14689:5086`)
- Use the Figma MCP (`get_design_context`) and follow the `figma-design-to-code` skill. Download assets locally, compress large photos with `sips` (resize, JPEG quality 80).
- Theme tokens live in `src/app/globals.css`:
  - shadcn tokens: `background` #F5F2E8, `foreground` #111827, `primary` #4C5A3D, `secondary`/`muted` #F5EFE6, `muted-foreground` #5F6B67, `border` #D2CEC3
  - Extra tokens: `support` #50160D, `sand`, `mint`, `sage`, `tan`, `ink`, `ink-strong`, `ink-soft`, `stroke`, `stroke-muted`, `stroke-subtle`, `footer-muted`, `gold`
- Button (`src/components/ui/button.tsx`): variants `default`, `outline`, `outline-primary`, `light`, `white`, plus shadcn defaults; sizes `pill-lg` (48px, 16px text), `pill` (48px, 14px text), `pill-sm` (36px)
- Layout gutter: `Section` uses `px-5 py-17.5 sm:px-10 lg:px-17.5` (70px at desktop, content width 1300 at 1440)

## Home Page

Sections in order: AnnouncementBar, header, Hero (carousel plus five category cards), TrustHighlights, ServicesPreview (circle pattern), Professionals, HowItWorks, Safety, ServiceGallery, Agencies, Match (profile card plus match factors), Testimonials, CtaBanner, footer.

Responsive behaviour:
- Header nav and actions show at `xl` (1280px); below that a Sheet menu opens from the hamburger
- Hero and How It Works switch to two columns at `xl`; Professionals cards go to three columns at `lg`; Match goes to two columns at `lg` and three at `xl`
- Verified at 375, 768, 1024 and 1440px with no horizontal overflow

Carousels:
- Hero, gallery and testimonials autoplay (4s, pause on hover, disabled for reduced motion) via `useAutoplay`
- Gallery on desktop (1024px and up, motion allowed) is a pinned, scroll-driven horizontal track; Embla and autoplay are disabled at that breakpoint. Mobile keeps the autoplay carousel

## Animation System

- All media queries and shared settings are in `src/lib/motion.ts`: `MOTION_OK`, `DESKTOP_MOTION`, `WIDE_MOTION`, `FINE_POINTER_MOTION`, `REVEAL_TRIGGER`
- Always use `REVEAL_TRIGGER` for scroll reveals. It uses `toggleActions: "play complete none none"` so fast flicks never leave content invisible
- `SmoothScroll` refreshes ScrollTrigger on body resize and `document.fonts.ready`; needed because font loading re-wraps headings on mobile
- `SectionTitle` reveals line by line automatically; `SectionDescription` and `EyebrowBadge` fade up (pass `animate={false}` to opt out)
- Intro overlay plays the logo video (`public/videos/logo-intro.mp4`, a 4s trim and crop of the supplied animation) once per session (`sessionStorage`), skips on click or key press, goes straight to the page if autoplay is refused, locks Lenis, and dispatches an intro-complete event that the hero waits for; a CSS fallback hides it after 3s
- Use `useScrollLock` for any dialog or sheet (stops Lenis), and add `data-lenis-prevent` to scrollable overlay content
- Sections stay server components; only the thin motion wrappers are client components
- Reduced motion: no intro, no Lenis, no pins, content renders static

## Known Placeholders and Decisions

- Announcement bar copy is lorem ipsum from Figma (`ANNOUNCEMENT` in `src/config/site.ts`)
- Testimonial quotes mention "Nestora" (likely an old brand name), kept as in the design
- Match card shows two stars next to "4.9", matching Figma
- Services page search filters cards client side by title, description and offerings; the Figma search field has no spec beyond its look
- Figma typos not copied: House Sitters CTA reads "Explore House-keeping" and Pet Care reuses the Concierge description
- Service card "Explore" CTAs (services page and home preview) open the service CTA modals. Figma copy had em-dashes, rewritten with commas and colons. The statistics and social proof numbers come straight from Figma and are unverified marketing claims
- Modal "Find a ... Professional" buttons open the "Tell us what you need" care request form (node `13972:2015`) in the same dialog. The same form is used for every service, with the service preselected. "Continue to Sign Up" saves the answers to sessionStorage (`avelliq:care-request`) and goes to `/sign-up`; the client dashboard home then shows "Finish posting your care request", which opens the form prefilled (Review and post, or Dismiss to clear it). "Learn more about our screening process" links to `/trust-safety#screening`
- Generic icons (chevrons, arrows, check, user) use lucide; brand icons are Figma SVGs. Trust & Safety Feather-style icons map to lucide equivalents; the hugeicons customer-support icon is a local SVG
- Trust & Safety CTAs (File Safety Report, Speak to Trust Agent) show the Coming soon alert until support flows exist
- Contact form validates on the client and again in the server action, then shows a success state, but nothing is delivered yet
- Contact page uses `siteConfig.contact` for email, phone and hours instead of the mismatched Figma values (Avelliq@gmail.com, support@avelliq.com, +1 (800) 555-CARE)
- Contact topics are placeholder copy written in code; Figma had none. The contact FAQ preview reuses the approved FAQ copy
- FAQs page answers use the approved client copy (updated 2026-11-18). Figma's "Nestora" mentions were changed to Avelliq
- FAQ hero illustration (`assets/images/faq/faq-illustration.svg`) was merged from the Figma layer SVGs because the file has no export access for this account
- "Forgot Password?" on sign in links to `/forgot-password`: an email field, then a "Check Your Email" state that never says whether the account exists (the API answers the same either way). "Use a different email" returns to the form with the email kept. Both password pages share `PasswordRecoveryShell`
- `/reset-password?token=...` is the target of the password reset email from the API. Without a token it shows an expired link state with "Request a New Link" (to `/forgot-password`). The page sets `referrer: no-referrer` and `noindex` because the token is in the URL. Submitting is simulated and redirects to sign in
- Figma has no designs for email verification, reset password, Forgot Password or Care Agency sign up; those screens follow the existing auth layout. Google still shows the Coming soon alert, and the Care Agency tab is disabled
- Hero category photos: Figma's Lifestyle assistant and Pet Care bitmaps are pre-stretched (2:3 and 3:2) and squeezed back by a fill-mode fill, so the local files are resampled to the 244:215 card ratio. Re-exporting the raw bitmaps brings the distortion back
- Dashboard: shell lives in `src/app/(dashboard)/layout.tsx` (shadcn Sidebar, drawer below 768px). Layouts use container queries because the sidebar changes the available width. Dates come from `useNow` (null on the server, so skeletons render first)
- Dashboard nav items without a page show the Coming soon alert. Logout (sidebar and profile menu) calls the API, clears the React Query cache and goes to `/sign-in`. Sign in redirects by the account's role (`ROLE_LANDING_PAGES`): clients to `/dashboard`, professionals to `/professional`, agencies to the home page until their dashboard exists
- Figma's dashboard greets "Sarah" while the header shows "Keylla Rose", and the week card names "Emily" for the booking shown with Dr. Eneoma Adebayo. The code uses one user (Keylla Rose) and one bookings list
- Find Care: Figma's first card says "Sarah Mitchell" but the panel it opens is Dr. Eneoma Adebayo (same photo and stats), so the code uses Eneoma for both. The panel's second location ("Boston, NA") and "France" were dropped. The mock user is now in New York to match Find Care
- Find Care results are mock data: six childcare professionals from Figma plus placeholders without photos (initials shown). Counts and pages are real, so they differ from Figma's 72. Care type filters come from each service's offerings. Only Eneoma has a full profile; the other panels skip sections without data. Saved professionals are kept in memory only
- Filters and search apply on submit (Figma has Apply and Search buttons). The date filter matches a professional's available weekdays. Request details shows the Coming soon alert; Post a Care Request opens the care request form and posts it (`POST /v1/care-requests`)
- Booking flow: one Formik instance with a Yup schema per step (BOOKING_SCHEMAS). Nothing is stored in the browser, so a refresh restarts the flow. Confirm creates the booking through the API and takes the card payment with Stripe
- Booking payment uses the saved card only (read-only fields). The security code is checked for format, held in memory and cleared on confirm. Use a payment provider's hosted fields before taking real cards. Figma has no add-card design
- Booking Figma copy that was sample data (Alex Morgan, Jamie, 123 Example Street) is shown as placeholders or replaced with the signed-in user. After confirmation the summary note reads "Paid with ..." instead of "You'll review everything before paying"
- Booking times run 6:00 AM to 10:00 PM in 30 minute slots, one hour minimum, from tomorrow, on the professional's available weekdays. The $10 service fee is from Figma. Times are wall-clock and labelled Eastern Time
- `/dashboard/find-care?professional=<id>` opens that profile panel
- My bookings: 17 mock bookings as in Figma, with dates relative to today, so counts shift as today's booking ends. Confirmed bookings become Completed once over; unanswered requests become Cancelled. References are AV-YYMMDD, with a suffix for a second booking on the same day
- My bookings Figma fixes: sidebar highlights My bookings (not Message), "19:00 AM" is 9:00 AM, duplicate rows are unique, upcoming rows really come first, and Reschedule is white because maroon on green is unreadable.
- Messages (both roles): conversations, messages and read state come from the API (`/v1/conversations`), one conversation per contact, addressed by the contact's user id. Two people can write to each other while a pending, confirmed or completed booking links them; booked contacts are listed before anyone has written. `useConversationEvents` (mounted by `MessagesLayout`) keeps the cache live over Server-Sent Events, so only the Messages pages hold a connection. `/dashboard/messages` previews the latest conversation on wide screens without marking it read until the user interacts with it; phones show the inbox first. The linked booking is the next one with that contact, or the latest past one. Archiving is saved per person (`PUT`/`DELETE /v1/conversations/:contactId/archive`) and lasts until a newer message arrives, which moves the conversation back to the inbox, search covers names and the latest message, and attach and voice show Coming soon. The info button opens a menu (profile, booking, archive) because Figma does not define it
- Payment wording comes from `describePayment`: pending bookings read "estimated, no charge yet" everywhere (Figma Messages), replacing "paid" on My bookings. Figma Messages also labels Grace's pending booking "Confirmed"; the code shows Awaiting
- Rescheduling: `RescheduleDialog` on My bookings and Booking details calls `POST /v1/bookings/:reference/reschedule` with the new start. The length and price stay the same, it closes 24 hours before the start (`reschedulableUntil`), and there is no Figma design, so it reuses the booking flow's calendar
- Receipts: `DownloadReceiptButton` (Payments sheet and Booking details) saves the PDF from `GET /v1/bookings/:reference/receipt`. The server builds it from the stored booking, leaves out care addresses, and marks refunded bookings as refunded
- Cancelling: `CancelBookingDialog` on Booking details calls `POST /v1/bookings/:reference/cancel`. Cancelling at least 24 hours before the start refunds the whole payment, later refunds nothing; the server owns the rule and sends `refundableUntil`. Refunded payments read "Refunded" on bookings, Payments and the statement, and are left out of the spending totals. A slot someone else booked answers 409 and returns the booking flow to the schedule step
- Professional dashboard: client rows reuse `BookingRowLayout`, `BookingFilterBar` and `useFilteredList` from bookings. Job statuses resolve with the clock (confirmed becomes In progress, then Completed; unanswered requests lapse to Cancelled). "View details" opens `/professional/calendar?booking=<id>` with that booking selected, because Figma has no professional booking details page. Mock client photos reuse the professional portraits, as Figma does
- Professional calendar: Month, Week and Day views start on Sunday (Figma). On narrow month views events show as coloured bars and the Bookings list below is the tap target. Blocked time is saved per account, listed under Bookings on the calendar page with an Unblock button, and keeps existing bookings (the dialog warns about them). The booking flow and Reschedule disable blocked days and times from `GET /v1/professionals/:id/unavailable-times`, which returns start and end only; the server refuses overlaps with 409. Block Time's start and end times reuse the booking flow's 30 minute slots
- The dashboard search bar (`features/search`, `POST /v1/search`) shows up to five matches of each kind. Clients find listed professionals, their bookings and their care requests; professionals find their bookings from the last 180 days (as far back as their calendar loads) by client, service or booking number. Results open the matching page through `useLinkedId`. It is a POST so names stay out of URLs and logs. The filter button and the admin search bar still show Coming soon, and messages are not searched
- The admin Users, Professionals, Bookings, Payments and Reviews lists are POST searches (`/v1/admin/<name>/search`) so names and emails stay out of URLs and logs.
- Admin reviews (`/v1/admin/reviews`): professionals report a review once, with a reason (`POST /v1/professional/reviews/:id/report`); it stays public and is flagged until an admin keeps or hides it. Hidden reviews leave the public profile, the rating and the professional's own list, and can be restored. The client who wrote one still sees it on their booking and isn't told
- Admin payments (`/v1/admin/payments`) come from bookings, one payment each. Declined cards are not listed because checkout deletes those bookings; Failed means a checkout Stripe cancelled. Membership payments and refunds made directly in the Stripe dashboard are not shown
- Admin bookings (`/v1/admin/bookings`): a paid booking stays confirmed in the database, so upcoming, in progress and completed come from its dates; there is no pending step. The page refreshes every minute. Care notes are left out on purpose. Cancelling from the admin side and export still show Coming soon
- Membership (Free, Standard $79, Premium $199 a month) is billed by Stripe. Choosing a paid plan opens Stripe Checkout; plan changes, cancelling and card updates open Stripe's billing page. Upgrades are charged pro rata at once; downgrades and cancellations wait for the period's end. The server creates the Stripe products, prices and billing page settings on first use; prices live in `data/membership-plans.ts` and the server's `membership-plans.ts` and must match. Free professionals can apply to 5 care requests per calendar month (UTC); paid plans are unlimited, and Premium professionals come first in Find Care's recommended order (`isFeatured`, copied from the membership). Clients see a "Featured" label on their card and profile, and a line above the results saying the placement is paid. The plan cards list only what each plan really gives
- Care requests are open posts: a client posts one (`/v1/care-requests`) and every listed professional in that service category sees it and can apply with an optional note (`/v1/professional/care-requests`, Open Requests and Applied tabs). Professionals see the client's first name only. Clients see applicants in the request sheet and go to the profile to book; opening the sheet marks applicants as seen. Neither Care Requests page has a Figma design, so both reuse the booking row and request sheet styles. Professionals without a complete listing can browse but not apply. Messaging still needs a booking. Earnings count paid, unrefunded bookings by the month the care was booked to end (viewer's time zone), without the service fee. Late cancellations are credited in full as soon as they happen, but add no hours or completed bookings. There is no payout system yet, so the page shows upcoming earnings instead of a next payment; Add Bank Account, View Profile and Update Profile show Coming soon
- Message events are delivered inside one API process: running several API instances needs a shared broker behind `ConversationEventsService.publish`
- "Booking Details" was removed from the sidebar (missing in the newer Figma frames); it opens from My bookings, the dashboard and the confirmation
- shadcn tabs, slider, popover, calendar and pagination were added from the official GitHub source because ui.shadcn.com was unreachable; Slider has an extra `getThumbLabel` prop and SheetContent an `overlayClassName` prop
- Form inputs use the `stroke` border instead of Figma's near-invisible `sand` border for contrast
- The home gallery's service detail dialog (service-detail.tsx) has not been redesigned against Figma

## Next Steps

1. Dashboard: Payment and Settings need designs; Care Requests pages need designs; Request details needs a flow
2. Messages: store archiving, add attachments and voice messages, and notify people of new messages while they are on other pages
3. Decide whether the home gallery dialog (service-detail.tsx) should be replaced by the new service CTA modal or redesigned separately
4. Build the remaining page (Resources)
5. Wire `sendContactMessage` (src/features/contact/actions.ts) to a real delivery channel (email service or API); it only validates today
6. Replace "Coming soon" alerts with real routes or flows as they become available

## Working Agreements

- Follow `.claude/rules/rules.md` (no em-dashes, DRY, shadcn first, mobile first, minimal comments)
- Verify UI changes in the browser at phone, tablet and desktop widths before finishing
- End every change with a short one-line conventional commit message; the user commits and pushes

## Auth Integration

- Sessions live in httpOnly cookies set by the API (`avelliq_access` 15 minutes, `avelliq_refresh` 7 days or 30 with Remember me). The client never sees tokens
- `apiClient` sends cookies (`withCredentials`), times out after 30 seconds, and turns every failure into `ApiError` (status, user-facing message, request ID). `getApiErrorMessage` shows the server message for 4xx and 503, and a fallback otherwise
- On a 401 from an authenticated call, the client refreshes once and retries; concurrent 401s share one refresh because the API rotates refresh tokens. Public auth calls pass `skipAuthRefresh`
- Auth calls live in `src/features/auth/api.ts` (form values to API payloads). `useCurrentUser` (query key `["auth", "current-user"]`), `useAuthenticatedUser` (inside `AuthGuard` only), `useLogin` (seeds the current user) and `useLogout` are in `src/features/auth/hooks/use-auth-queries.ts`; other forms call `useMutation` directly
- `AuthGuard` wraps the dashboard layout: spinner while loading, signed-out visitors go to `/sign-in`, other roles go to their landing page, and network or server errors show a Try again screen
- Client sign up asks only for name, email and password. `QuestionnaireGate` (inside `AuthGuard` in the `(dashboard)` layout) replaces every client dashboard page with the questionnaire while the API reports `needsQuestionnaire`, for existing clients too. Questions live in `src/features/questionnaire/data/client-questions.ts` and their values are mirrored in avelliq-server `questionnaire-options.ts`; answers are saved with `PUT /v1/client/questionnaire`. The client's mockup says "1 of 9" but only eight questions were supplied
- `QuestionnaireGate` lives in `features/dashboard` and is mounted by `DashboardShell` for any role. Professionals see the registration questionnaire (`features/professional-onboarding`, saved with `PUT /v1/professionals/me/registration`), existing professionals included. A "No" to 18 or older or to screening blocks with an inline error. "Continue to Verification" opens a placeholder screen that explains facial verification, driver's license and SSN checks; no verification provider is wired yet and the application stays pending review. Email ownership is no longer verified at sign up (the API's code endpoints still exist, unused)
- Registration services mirror avelliq-server `professional-onboarding-options.ts`. Services that match a Find Care category set the listing's `serviceCategory` (first match, unless one is already set); Education and tutoring, Travel support and Event support are saved but have no Find Care category, so a professional with only those cannot be listed yet
- Complete your profile (`/professional/profile/details`, linked from My profile and the overview's "Tell Us About Your Experience" card) holds the optional detailed questions in five sections, saved with `GET`/`PUT /v1/professionals/me/details` as one JSON document. Résumé and portfolio uploads show "coming soon". The option lists for client types, communication styles and advance notice were written in code and need the client's confirmation. Admins cannot see registration or detail answers yet
- The profile menu shows initials, because accounts have no avatar yet
- New messages create a `MESSAGE` notification without the message text, one per conversation (a newer one replaces it). Reading the conversation marks it read
- Notification preferences (both roles) are saved per account with `GET`/`PATCH /v1/notifications/preferences`. Turning in-app off stops new bell notifications except security notices (password changed). Email, push and SMS choices are stored but those channels do not send anything yet
- Client Settings opens on Personal details (`features/client-profile`, `GET`/`PATCH /v1/client/profile`): name, phone, city and home address. Blank contact details are cleared, email is read only, and there is no Figma design. The city shows in the dashboard header, and the saved phone, city and address fill in the booking flow's care step
- Local development against Neon in AWS us-east-2 is slow from high-latency networks: a new database connection can take 2 to 20 seconds. The API keeps pooled connections open for 5 minutes to avoid paying that on every request

