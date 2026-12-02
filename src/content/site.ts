// DRAFT — content pending client approval.
//
// tagline and footerNote are not yet client-provided copy: tagline is a
// short compression of the approved mission language, and footerNote reuses
// the approved home mission pull quote verbatim. Flag both for review.
// ein is null until the client supplies a real EIN; the footer omits the
// 501(c)(3)/EIN line entirely while it is null, the same null-safe treatment
// as donationUrl.
import type { SiteSettings } from "./types";

export const siteSettings: SiteSettings = {
  orgName: "The Crockett Foundation",
  tagline: "Removing financial barriers to global education.", // draft — pending review
  contactEmail: "omar@crockettfoundationdc.org",
  ein: null,
  socialLinks: [
    { label: "Instagram", href: "https://www.instagram.com/crockettfoundationdc/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/crockettfoundationdc/" },
  ],
  // PayPal hosted button RM66SK44W3WY6 (standalone payment page).
  // Drives the header Donate button and the Partner page's PayPal button.
  donationUrl: "https://www.paypal.com/ncp/payment/RM66SK44W3WY6",
  footerNote:
    "To limit financial barriers to global education by providing financial and educational assistance to underserved high school and college students.", // draft — pending review; reused verbatim from the home mission pull quote
};
