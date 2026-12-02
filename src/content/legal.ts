// DRAFT — policy text pending review by the client and, ideally, legal counsel.
//
// Written to match what the site actually does today: a static site with no
// accounts, no analytics scripts and no advertising; donations are handled on
// PayPal's own pages; content is managed in Sanity; the contact form is a
// third-party service that has not been chosen yet (see CONTACT_FORM_URL).
// If any of that changes (analytics, newsletter, a form provider), update the
// matching section below and the lastUpdated date.
import type { LegalPage } from "./types";

export const legalPages: LegalPage[] = [
  {
    slug: "privacy",
    title: "Privacy Policy",
    lastUpdated: "December 2, 2026",
    sections: [
      {
        heading: "Who We Are",
        paragraphs: [
          "The Crockett Foundation (“the Foundation,” “we,” “us,” or “our”) is a nonprofit organization dedicated to removing financial barriers to global education. This policy applies to our website, crockettfoundationdc.org, and to the information you share with us through it.",
        ],
      },
      {
        heading: "Information We Collect",
        paragraphs: [
          "We collect only the information needed to operate the website and carry out our mission. This may include:",
        ],
        items: [
          "Information you provide directly, such as your name, email address, and the contents of any message you send us through our contact form or by email, including inquiries about partnerships, internships, or events.",
          "Donation information. Donations are processed by PayPal on its own secure pages. We do not collect or store your payment card or bank details. We may receive limited details from PayPal, such as your name, email address, and donation amount, so that we can acknowledge your gift.",
          "Technical information that is collected automatically when you visit, such as your IP address, browser type, device type, and the pages you view. This is typically recorded in standard server logs by our hosting provider.",
        ],
      },
      {
        heading: "How We Use Your Information",
        paragraphs: ["We use the information we collect to:"],
        items: [
          "Respond to your questions and requests.",
          "Process, acknowledge, and keep records of donations.",
          "Administer our programs, events, internships, and partnerships.",
          "Maintain the security and performance of our website.",
          "Meet our legal, accounting, and reporting obligations.",
        ],
      },
      {
        heading: "How We Share Your Information",
        paragraphs: [
          "We do not sell, rent, or trade your personal information. We share information only with trusted service providers that help us operate the website and our programs, such as payment processing, web hosting, content management, and form handling. These providers may use your information only to perform services on our behalf. We may also disclose information when required by law or to protect the rights, safety, and security of the Foundation, our community, or others.",
        ],
      },
      {
        heading: "Third-Party Services and Links",
        paragraphs: [
          "Our website links to services operated by others, including PayPal for donations and Instagram and LinkedIn for social media. When you follow these links, you leave our website, and your information is governed by the privacy practices of the third party. We encourage you to review their policies, as we are not responsible for their content or practices.",
        ],
      },
      {
        heading: "Cookies",
        paragraphs: [
          "Our website does not use advertising or cross-site tracking cookies. Third-party services you choose to visit through our site, such as PayPal, may set their own cookies in accordance with their own policies. You can control or delete cookies through your browser settings.",
        ],
      },
      {
        heading: "Data Retention and Security",
        paragraphs: [
          "We keep personal information only for as long as it is needed for the purposes described in this policy, or as required by law, including for financial recordkeeping. We use reasonable administrative and technical safeguards to protect the information we hold. However, no method of transmission or storage is completely secure, and we cannot guarantee absolute security.",
        ],
      },
      {
        heading: "Children’s Privacy",
        paragraphs: [
          "Some of our programs serve high school students, but our website is directed to parents, educators, donors, and partners, and not to children under 13. We do not knowingly collect personal information from children under 13. If you believe a child has provided us with personal information, please contact us and we will delete it promptly.",
        ],
      },
      {
        heading: "Your Choices and Rights",
        paragraphs: [
          "You may contact us at any time to request access to the personal information we hold about you, or to ask that we correct or delete it. Depending on where you live, you may have additional rights under applicable privacy laws. We will respond to verified requests within a reasonable time and in accordance with the law.",
        ],
      },
      {
        heading: "Changes to This Policy",
        paragraphs: [
          "We may update this policy from time to time to reflect changes in our practices or legal requirements. When we do, we will post the revised policy on this page and update the “Last updated” date above. Your continued use of the website after changes are posted means you accept the updated policy.",
        ],
      },
      {
        heading: "Contact Us",
        paragraphs: [
          "If you have questions about this policy or how your information is handled, please contact us at the email address below.",
        ],
      },
    ],
  },
];
