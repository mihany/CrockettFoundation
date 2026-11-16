import type { Opening, OpeningWorkMode } from "@/content/types";
import { StatusBadge } from "./StatusBadge";
import { OPENING_TYPE_LABEL, applicationMailto, formatOpeningDate } from "@/lib/openings";

interface OpeningCardProps {
  opening: Opening;
  /** Fields the applicant's email must contain; pre-fills the mailto body. */
  requiredFields: string[];
  /** Closed openings show no apply button. */
  closed?: boolean;
}

const WORK_MODE_LABEL: Record<OpeningWorkMode, string> = {
  "in-person": "In person",
  remote: "Remote",
  hybrid: "Hybrid",
};

// No box, matching ProgramCard and EventCard: the block is separated by space
// and a hairline rule, not a border around it.
export function OpeningCard({ opening, requiredFields, closed = false }: OpeningCardProps) {
  const where =
    opening.workMode === "remote"
      ? "Remote"
      : [WORK_MODE_LABEL[opening.workMode], opening.location].filter(Boolean).join(" · ");
  const details = [
    OPENING_TYPE_LABEL[opening.type],
    opening.timeCommitment,
    where,
    opening.closingDate && `${closed ? "Closed" : "Apply by"} ${formatOpeningDate(opening.closingDate)}`,
  ].filter(Boolean);
  const emails = [opening.applicationEmail, ...opening.additionalApplicationEmails];

  return (
    <article className="max-w-[72ch]">
      <div className="flex flex-wrap items-center gap-3">
        <h3 className="font-display text-xl text-gold-deep">{opening.title}</h3>
        <StatusBadge status={closed ? "closed" : opening.status} />
      </div>
      <p className="mt-2 text-sm font-medium text-gold-primary">{details.join(" · ")}</p>
      <div className="mt-3 space-y-3 text-ink">
        {opening.description.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>

      {!closed &&
        (opening.status === "open" ? (
          <div className="mt-5">
            <a
              href={applicationMailto(opening, requiredFields)}
              className="inline-block rounded-sm bg-gold-primary px-6 py-3 text-sm font-medium text-white hover:bg-gold-deep"
            >
              Apply by email
            </a>
            <p className="mt-3 text-sm text-ink-muted">
              Email your CV to {emails.join(", ")}
            </p>
          </div>
        ) : (
          <p className="mt-5 text-sm text-ink-muted">Applications open soon.</p>
        ))}
    </article>
  );
}
