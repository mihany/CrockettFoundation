import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPageIntro, getLegalPage, getSiteSettings } from "@/content";
import { Container } from "@/components/Container";
import { Section } from "@/components/Section";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const pageIntro = await getPageIntro("privacy");
  return pageMetadata({ title: "Privacy Policy", description: pageIntro.intro, path: "/privacy/" });
}

export default async function PrivacyPage() {
  const [pageIntro, legalPage, settings] = await Promise.all([
    getPageIntro("privacy"),
    getLegalPage("privacy"),
    getSiteSettings(),
  ]);

  if (!legalPage) {
    notFound();
  }

  return (
    <>
      <section className="bg-white pt-16 pb-12 sm:pt-20 sm:pb-16">
        <Container>
          <h1 className="font-display text-4xl text-gold-deep sm:text-5xl">{pageIntro.heading}</h1>
          <p className="mt-6 max-w-[60ch] text-lg text-ink">{pageIntro.intro}</p>
          <p className="mt-4 text-sm text-ink-muted">Last updated: {legalPage.lastUpdated}</p>
        </Container>
      </section>

      <Section rule>
        <div className="flex max-w-[72ch] flex-col gap-10 text-ink">
          {legalPage.sections.map((section) => (
            <section key={section.heading} className="flex flex-col gap-4">
              <h2 className="font-display text-2xl text-gold-deep">{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {section.items && (
                <ul className="list-disc space-y-2 pl-6">
                  {section.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
              {section.heading === "Contact Us" && (
                <p>
                  <a
                    href={`mailto:${settings.contactEmail}`}
                    className="text-gold-primary underline underline-offset-2"
                  >
                    {settings.contactEmail}
                  </a>
                </p>
              )}
            </section>
          ))}
        </div>
      </Section>
    </>
  );
}
