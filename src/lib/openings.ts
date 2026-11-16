import type { Opening, OpeningType } from "@/content/types";

// Dates are plain calendar dates (YYYY-MM-DD), parsed and formatted in UTC so
// the displayed day never shifts with the build machine's timezone.
const dateFormat = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "long",
  day: "numeric",
  timeZone: "UTC",
});

export function formatOpeningDate(date: string): string {
  return dateFormat.format(new Date(`${date}T00:00:00Z`));
}

export const OPENING_TYPE_LABEL: Record<OpeningType, string> = {
  internship: "Internship",
  volunteer: "Volunteer",
  staff: "Staff position",
  other: "Opening",
};

/**
 * An opening is closed when an editor marks it closed, or once its closing
 * date has fully passed (the closing day itself still counts as open).
 * Evaluated at build time — this is a static export, so the daily rebuild is
 * what moves an expired opening into the closed tab.
 */
export function isClosed(
  opening: Pick<Opening, "status" | "closingDate">,
  now = new Date(),
): boolean {
  if (opening.status === "closed") return true;
  if (!opening.closingDate) return false;
  const endOfClosingDay = new Date(`${opening.closingDate}T00:00:00Z`).getTime() + 24 * 60 * 60 * 1000;
  return endOfClosingDay <= now.getTime();
}

/** Open and coming-soon openings (open first), versus closed ones. */
export function splitOpenings(openings: Opening[], now = new Date()) {
  const closed = openings.filter((o) => isClosed(o, now));
  const active = openings
    .filter((o) => !isClosed(o, now))
    .sort(
      (a, b) =>
        Number(a.status === "coming-soon") - Number(b.status === "coming-soon") ||
        a.order - b.order,
    );
  // Most recently posted first, so the freshest closed openings load first.
  closed.sort((a, b) => b.postedDate.localeCompare(a.postedDate));
  return { active, closed };
}

/** Pre-filled application email: to the main address, copying any others. */
export function applicationMailto(
  opening: Pick<Opening, "title" | "applicationEmail" | "additionalApplicationEmails">,
  requiredFields: string[],
): string {
  const params = [
    ...(opening.additionalApplicationEmails.length > 0
      ? [`cc=${opening.additionalApplicationEmails.map(encodeURIComponent).join(",")}`]
      : []),
    `subject=${encodeURIComponent(`Application: ${opening.title}`)}`,
    `body=${encodeURIComponent(requiredFields.map((field) => `${field}:`).join("\n\n"))}`,
  ];
  return `mailto:${opening.applicationEmail}?${params.join("&")}`;
}
