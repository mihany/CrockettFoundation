import type { Metadata } from "next";
import { getFaqs, getOpenings, getPartnerContent } from "@/content";
import { Container } from "@/components/Container";
import { Section } from "@/components/Section";
import { DonateBlock } from "@/components/DonateBlock";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";
import { OpeningCard } from "@/components/OpeningCard";
import { ClosedOpenings } from "@/components/ClosedOpenings";
import { splitOpenings } from "@/lib/openings";
import { jobPostingJsonLd, pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const partner = await getPartnerContent();
  return pageMetadata({
    title: "Partner With Us: Internships, Partnerships and Donations",
    description: partner.donateBody,
    path: "/partner-with-us/",
  });
}

export default async function PartnerWithUsPage() {
  const [partner, openings, faqs] = await Promise.all([
    getPartnerContent(),
    getOpenings(),
    getFaqs(["whatIs", "location", "countries"]),
  ]);
  const { internships } = partner;
  const { active, closed } = splitOpenings(openings);
  const open = active.filter((opening) => opening.status === "open");

  return (
    <>
      {/* Only live postings get JobPosting markup; coming-soon and closed ones don't. */}
      {open.length > 0 && <JsonLd data={open.map(jobPostingJsonLd)} />}
      <section className="bg-white pt-16 pb-12 sm:pt-20 sm:pb-16">
        <Container>
          <h1 className="font-display text-4xl text-gold-deep sm:text-5xl">Partner with us</h1>
        </Container>
      </section>

      <Section rule>
        <h2 className="font-display text-2xl text-gold-deep">{internships.heading}</h2>
        <p className="mt-4 max-w-[72ch] text-ink">{internships.intro}</p>
        <p className="mt-4 max-w-[72ch] text-ink">{internships.commitment}</p>

        <h3 className="mt-8 font-display text-xl text-gold-deep">Current openings</h3>
        {active.length > 0 ? (
          <ul className="mt-6 flex flex-col gap-10">
            {active.map((opening) => (
              <li key={opening.id}>
                <OpeningCard opening={opening} requiredFields={internships.requiredFields} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-3 max-w-[72ch] text-ink-muted">
            No openings right now. Check back soon, or email us at{" "}
            <a
              href={`mailto:${partner.contactEmail}`}
              className="text-gold-primary underline underline-offset-2"
            >
              {partner.contactEmail}
            </a>
            .
          </p>
        )}

        {open.length > 0 && (
          <>
            <h3 className="mt-10 font-display text-xl text-gold-deep">{internships.applyHeading}</h3>
            <p className="mt-3 max-w-[72ch] text-ink">{internships.applyIntro}</p>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-ink marker:text-gold-accent">
              {internships.requiredFields.map((field) => (
                <li key={field}>{field}</li>
              ))}
            </ul>
          </>
        )}

        <ClosedOpenings closed={closed} requiredFields={internships.requiredFields} />
      </Section>

      <Section tone="cream" rule>
        <h2 className="font-display text-2xl text-gold-deep">{partner.partnershipHeading}</h2>
        <p className="mt-4 max-w-[72ch] text-ink">{partner.partnershipBody}</p>
      </Section>

      <Section rule>
        <h2 className="font-display text-2xl text-gold-deep">{partner.donateHeading}</h2>
        <p className="mt-4 max-w-[72ch] text-ink">{partner.donateBody}</p>
        <div className="mt-6">
          <DonateBlock donationUrl={partner.donationUrl} contactEmail={partner.contactEmail} />
        </div>
      </Section>

      <FaqSection faqs={faqs} />

      <Section tone="cream" rule>
        <h2 className="font-display text-2xl text-gold-deep">Contact</h2>
        <a
          href={`mailto:${partner.contactEmail}`}
          className="mt-4 inline-block text-gold-primary underline underline-offset-2"
        >
          {partner.contactEmail}
        </a>
      </Section>
    </>
  );
}
