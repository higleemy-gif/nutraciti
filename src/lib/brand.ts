// Single source of truth for brand facts.
// Source: Nutraciti Website Content Correction Guide (Stayverse Studio, 14 Nov 2026), section 3,
// plus owner-supplied facts added in the round 1 corrections (Malaysia office, X account).
// Change a value here and it updates everywhere on the site.

export const BRAND_NAME = "Nutraciti International";
export const SITE_DOMAIN = "www.nutraciti.com";
// Production origin, used for canonical URLs, Open Graph, the sitemap and structured data.
export const SITE_ORIGIN = "https://www.nutraciti.com";
export const EMAIL = "info@nutraciti.com";
export const PHONE_DISPLAY = "+91 93285 45694";
export const PHONE_TEL = "+919328545694";

export const OFFICE_ADDRESS = "810, One World West, Ambli-Bopal Rd, Ambli, Ahmedabad, Gujarat 380058";
export const SATELLITE_ADDRESS = "Mauryansh Elanza, Shyamal Cross Road, Near Parekh's Hospital, 132 Feet Ring Road, Satellite, Ahmedabad, Gujarat 380015";
export const RND_ADDRESS = "Shrine Villa, D33 & 34, Swayam by Addore, Kunvar Village, Sanand-Nal Sarovar to GIDC Road, Sanand, Gujarat 382110";
export const MALAYSIA_OFFICE = "Nutraciti International Pvt. Ltd., Suite 33-01, 33rd Floor, Menara Keck Seng, 203 Jalan Bukit Bintang, 55100 Kuala Lumpur, Malaysia";

export const ONE_LINER = "Nutraciti International is a beauty, wellness and personal-care company that combines traditional wellness with modern formulation science.";
export const FOOTER_TAGLINE = "Science-led, nature-inspired skin and hair care. Made in India.";

export const COUNTRY_OF_ORIGIN = "India";

// Online ordering is closed until the owner confirms prices, shipping and returns terms
// and a real Razorpay checkout is built (guide sections 14, 17 and 18). Product pages
// offer an enquiry instead, and the cart, wishlist and account icons stay hidden.
export const ORDERING_CLOSED_TEXT = "Online ordering is not available yet. Contact us to order.";

// Exact wording required by the guide: "certified" for ISO, "registered" for FDA.
export const CERTIFICATIONS = [
  "ISO 9001:2015 Certified",
  "ISO 22716 Cosmetics GMP",
  "WHO-GMP Certificate",
  "U.S. FDA Registration (Cosmetics)",
  // Supplied by the owner in the round 1 corrections, after the guide was written.
  "AYUSH Certified GMP Facility",
] as const;

export const FACILITY_LICENCES = [
  "Factory Licence",
  "Food and Drug Cosmetic Licence",
  "FSSAI Certificate",
  "U.S. FDA Registration (Food and Nutraceuticals)",
  "GPCB Certificate",
  "Legal Metrology Registration",
  "Import Export Code",
] as const;

// PAN, D-U-N-S, Certificate of Incorporation and GS1 barcode are deliberately not
// listed: the guide says they are not credentials and must not be shown. Trade mark
// status is left out until the owner confirms "registered" or "applied for".
export const COMPANY_REGISTRATIONS = ["GST registered", "MSME registered"] as const;

// The company's own FSSAI registration, from the Registration ID Card the owner supplied.
// Shown in the Company card on the About page, separate from the facility licences above.
export const FSSAI_REGISTRATION = {
  number: "20726051000983",
  name: "Nutraciti International Private Limited",
  kindOfBusiness: "Wholesaler",
  issuingAuthority: "Ahmedabad",
  issuedOn: "26 November 2026",
  feePaidUpTo: "25 November 2036",
} as const;

// Homepage trust strip. Each entry links to the About page certifications block.
export const TRUST_STRIP = [
  { strong: "ISO 9001:2015 Certified", rest: "manufacturing facility", icon: "verified" },
  { strong: "ISO 22716", rest: "Cosmetics Good Manufacturing Practice", icon: "workspace_premium" },
  { strong: "WHO-GMP", rest: "certified facility", icon: "health_and_safety" },
  { strong: "U.S. FDA registered", rest: "facility (cosmetics)", icon: "fact_check" },
] as const;

// Social links. The guide flags the Instagram, Facebook and YouTube handles as
// unconfirmed (the live site used two different Instagram handles), so only the X
// account the owner supplied is listed. Add the others here once confirmed and they
// appear in the footer, the About page and the Contact page.
export type SocialLink = { name: string; url: string; handle: string };
export const SOCIAL_LINKS: SocialLink[] = [
  { name: "X", url: "https://x.com/nutraciti19", handle: "x.com/nutraciti19" },
];
