# Maintaining Love Long Eaton

The content improvements made on 10 October 2026 add a sourced outdoor guide,
three suggested visit plans, practical context on council notices, and expiry
checks for dated content. They do not establish an audience or
guarantee advertising approval.

## Weekly editorial review

- Check the current weekend page and recurring activities against organiser
  information. A recurring event can remain in the calendar indefinitely without
  an end date; remove or amend it when its organiser changes the schedule.
- Check prices, service times and access details in guides against their linked
  sources. Change a checked date only after actually reviewing the information.
- Review corrections received through the contact form, including the affected
  page and the source supporting a change.
- Add useful local comparisons or practical information when verified. More
  pages or longer descriptions alone do not make a guide more useful.

## Event and news images

Always find images on the organiser’s or linked source page. Use the relevant
production poster or event photograph, keep a local copy, and record its source
and credit. Inspect posters for dates, times and booking details. Use `contain`
for artwork with text so it remains readable. Do not substitute generated artwork
or a generic venue photograph for available source event images.

## Publishing news

Published stories live in `src/lib/data/news.ts` under `newsItems`. Each must
have an HTTPS source link. Keep unverified stories in `newsDrafts`; these are
excluded from public routes, the homepage and the sitemap. The motorway story
is retained there pending verification of its support and appraisal claims.

Use an ISO `validUntil` date for time-limited offers, dated guides and guide cards.
Public pages, navigation and the sitemap exclude them after that London calendar
date. Guide cards can also specify `endTime` for sessions finishing that day.
Delete expired event and offer entries, their guide cards and unreferenced images
from the source during maintenance; do not retain public event archives. News
publication dates and source-check dates are not expiry dates. A `checkedOn` date records review of the
source, not confirmation of the current state of construction or a personal visit.

## Before an advertising resubmission

1. Deploy the reviewed changes and check the public guide, planner, news pages
   and contact form.
2. Run `pnpm test`. This checks types, event and offer expiry, publication source
   requirements, the production build, metadata, sitemap membership and links.
3. Check real audience evidence in Search Console and analytics: search clicks,
   returning visitors and which guides readers use. No audience figures have
   been verified as part of these changes.
4. Continue updating the useful pages and addressing reader corrections. Submit
   once the public site and its actual audience support the application, rather
   than assuming these code changes alone satisfy the review.

Google's guidance: https://support.google.com/adsense/answer/7299563

## Automated subscriber emails

The existing newsletter segment receives two branded campaigns:

- Thursday at 18:00 Europe/London: the Friday–Sunday weekend guide.
- Sunday at 18:00 Europe/London: “Coming up this week”, covering the following
  Monday–Friday, with up to eight dated events and weekly activities.

Both use `RESEND_API_KEY`, `RESEND_SEGMENT_ID`, `CONTACT_FROM_EMAIL` and
`CRON_SECRET`. Each endpoint has 17:00 and 18:00 UTC cron entries; its London
weekday/hour check permits only the matching local 18:00 invocation through BST
and GMT. Production deployment activates changes to these schedules.

`/api/cron/weekly-email` and `/api/cron/week-ahead-email` require the cron bearer
secret. The existing `?send=now` override sends immediately, so use it only for
an intentional subscriber send. Campaign names and HTML markers include the
campaign type and date range to distinguish the two emails and detect repeats.

Unknown dates, TBC listings and monthly activities without explicit occurrence
dates are omitted. Keep dated listings and weekly series start/end dates current.
In the Thursday weekend email, Long Eaton parkrun and junior parkrun are fallback
listings: include them only when no other eligible weekend events are available.
Run `pnpm test:newsletter` to check calendar selection, branding, timezone gates,
authorization and duplicate handling without sending real emails.

## Event filters, submissions and map

The events page accepts shareable `q`, `category`, `view`, `from`, `to`, `cost`
and `family` query parameters. Date ranges include multi-day events, explicit
performance dates and weekly sessions within their start/end dates. Monthly
activities without confirmed occurrence dates do not match date filters. Unknown
prices and audiences remain visible without their corresponding filters; add
clear price and audience details when reviewing new listings.

`/submit-event` and `/add-business` send structured submissions to the existing
site inbox through Resend, using `RESEND_API_KEY` and `CONTACT_FROM_EMAIL`.
A photo is optional (JPG, PNG or WebP, maximum 3 MB) and requires a credit.
Nothing is published automatically. Review each submission, check its source,
and update the existing content data files and local images as appropriate.
Contact details are for follow-up; they are not automatically public listing data.

The `/map` page uses Leaflet with OpenStreetMap tiles and attribution. Explicit
landmark locations and their OSM object links live in `src/lib/data/map.ts`.
Other pins use approximate postcode areas in
`src/lib/data/imported/map-postcodes.json`. These are representative areas derived
from public OSM address objects, not verified entrances. Several listings share
a pin; listings without reliable coordinates stay in the list without a pin.
Do not copy a similarly named venue's coordinates without checking its address.

To refresh postcode areas, download public OSM XML area extracts and run
`python3 scripts/import-map-locations.py /path/to/extract.osm [...]` from the
repository root. The importer matches postcode data locally; it does not send
listing data to a geocoding service. Review the generated coordinates before use
and preserve OpenStreetMap attribution. New postcodes without a matching public
address need a reviewed location before a pin is added.

Run `pnpm test:features` for filter edge cases, map coverage and submission
validation, photo handling and email payloads with mocked delivery. Tests do not
send enquiries. The normal `pnpm test` includes these checks.

## Visual style

The site keeps blue for primary actions, forest green for outdoor places and
amber for event metadata. Colour tokens and local system font stacks live in
`tailwind.config.ts`; shared component styles live in `src/app.css`. Keep shared
styles in Tailwind's components layer so explicit utility classes can override
them. Large headlines use a system serif; navigation, forms and supporting text
use a system sans serif. No web-font download is required.

Use the existing local photographs for town and place features. Preserve event
posters and logos with `object-contain`, rather than cropping out their text.
`PageHero` provides a consistent photographic page introduction; `Icon` supplies
the shared decorative line icons. Do not replace organiser artwork with generic
photography. New photos still need the source and credit checks above.

Event cards share price/family classification with their filters. Their date
blocks show the next confirmed performance, skip finished sessions and label
recurring schedules separately. Keep the complete date, price and venue text
visible as well as the short date block. Business cards use compact rows on
phones and image-led cards on larger screens. Keep keyboard focus visible and
honour reduced-motion preferences when adding interactions.
