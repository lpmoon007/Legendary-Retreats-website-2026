// Per-page Open Graph / Twitter share image.
// Maps a generated page key (see keyFor() in scripts/generate.mjs) to a source
// photo under public/assets. scripts/og-images.mjs renders each into a 1200x630
// JPG at /assets/og/<name>.jpg; scripts/generate.mjs rewrites that page's
// og:image + twitter:image to point at it and declares the dimensions.
// Pages NOT listed here keep the branded default (assets/brand/og-default.png) —
// e.g. /contact. Several pages intentionally share a source image.
export const OG_MAP = {
  // Landing / section pages
  'home': 'field/team-desert-tea',
  'destinations__colorado': 'destinations/colorado-aspen-trail',
  'destinations__vail-colorado': 'destinations/vail-gore-range',
  'destinations__utah': 'destinations/utah-slot-canyon',
  'destinations__alaska': 'destinations/alaska-lakeshore-fire',
  'destinations__alula-saudi-arabia': 'destinations/alula-dusk',
  'destinations__british-virgin-islands': 'destinations/bvi-headland-anchorage',
  'destinations__arizona': 'destinations/arizona-sonoran-debrief',
  'executive-immersion__las-vegas': 'destinations/las-vegas-mojave-outlook',
  'ways-to-work-together': 'field/luxury-lodge-sunset',
  'about': 'field/james-carter',
  'experience': 'field/g-img1494',
  'executive-retreat-planners': 'sailing/regatta',
  'board-retreat': 'destinations/napa-calistoga',
  'strategic-planning-retreat': 'field/g-img1357',
  'retreat-cost-estimator': 'offroad/phoenix/phx-vista',
  'procurement': 'sailing/offshore-passage',

  // Destinations
  'destinations': 'field/sierra-peaks',
  'destinations__moab-utah': 'destinations/moab-canyon-rim',
  'destinations__san-juan-mountains-colorado': 'destinations/san-juan-snow-shelter',
  'destinations__sierra-nevada': 'destinations/sierra-alpine-lake',
  'destinations__great-basin-desert': 'destinations/great-basin-two-track',
  'destinations__death-valley': 'destinations/death-valley-salt-flats',
  'destinations__sedona-arizona': 'destinations/sedona-strategy-terrace',
  'destinations__costa-rica': 'destinations/costa-rica-jungle-ridge',
  'destinations__napa-valley': 'destinations/napa-vineyard-table',
  'destinations__lake-tahoe': 'destinations/tahoe-lake-canoe',
  'destinations__jackson-hole-wyoming': 'destinations/jackson-teton-ride',
  'destinations__montana': 'destinations/montana-river',

  // Signature formats
  'formats__cabin-fever': 'field/mining-lodge',
  'formats__winter-survival': 'field/w-img12322',
  'formats__wilderness-expedition': 'field/raft-img0003',
  'for-executive-assistants': 'destinations/napa-alila',
  'offsite-vs-executive-retreat': 'field/sierra-peaks',
  'offsite-vs-team-building': 'field/new-fire-with-team',

  'formats': 'field/rubicon-rockcrawl',
  'executive-off-road-immersion': 'field/rubicon-rockcrawl',
  'sailing-team-building': 'destinations/sailing-schooner',
  'luxury-executive-retreat': 'field/luxury-lodge-sunset',
  'executive-immersion': 'field/redrock-jeep',
  'corporate-retreat-ideas': 'field/rover-desert-joy',
  'executive-offsite-ideas': 'field/rubicon-summit-group',
  'leadership-retreat-ideas': 'field/g-img1361',
  'retreat-planning-kit': 'field/new-fire-with-team',

  // Planning guides
  'how-to-plan-a-leadership-retreat': 'field/g-img1950',
  'how-to-plan-an-executive-offsite': 'offroad/los-angeles/la-hungry-valley',
  'leadership-offsite-agenda': 'field/luxury-lodge-sunset',
  'why-leadership-offsites-dont-stick': 'field/snow-hiking',
  'leadership-team-offsite-facilitator': 'field/james-carter',

  // Case studies (text pages — images chosen to match each engagement)
  'case-studies': 'field/rover-desert-joy',
  'case-studies__alaska-executive-vulnerability': 'field/overlook-alaska',
  'case-studies__san-juan-mountains-work-ethic': 'field/snow-cave-build',
  'case-studies__online-auto-retailer-leadership-team': 'field/rover-desert-joy',
  'case-studies__everglades-abundance-mindset': 'field/raft-img0003',
  'case-studies__federal-fiscal-leadership-team': 'field/new-fire-with-team',

  // Field Notes (essays — images chosen to match each topic)
  'field-notes': 'field/rubicon-summit-group',
  'field-notes__do-leadership-retreats-work': 'field/rubicon-summit-group',
  'field-notes__two-questions-leadership-retreat': 'field/james-portrait',
  'field-notes__align-leadership-team': 'field/team-desert-tea',
  'field-notes__questions-before-executive-retreat': 'field/new-fire-with-team',
  'field-notes__30-day-reinforcement': 'field/snow-hiking',
  'field-notes__what-is-an-experiential-leadership-retreat': 'field/kayak-fjord',
  'field-notes__executive-retreat-cost': 'field/sierra-lodge-night',
  'field-notes__newly-formed-post-merger-leadership-team': 'field/new-fire-with-team',
  'field-notes__signature-vs-bespoke-retreat': 'field/sierra-lodge-night',
  'executive-retreats-near-national-parks': 'img/canyon-brief.QIZXyOZQ_Z2lddMB',
  'board-retreat-facilitators': 'img/impossible-lunch.BienYa1Y_Z5g0Bk',
  'best-adventure-executive-retreat-companies': 'img/extraction.D8CJRmF__D9axx',
  'is-an-executive-retreat-worth-it': 'field/new-img-9364',
  'retreat-for-executive-team-in-conflict': 'field/w-img1278',
  'executive-team-alignment-offsite': 'img/desert-table.pE9jYDkB_ZihOUd',
  'retreat-for-newly-merged-leadership-team': 'field/g-img1434',
  'best-executive-retreat-locations': 'field/luxury-lodge-sunset',
};
