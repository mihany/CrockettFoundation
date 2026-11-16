import { defineField, defineType } from "sanity";

type OpeningDoc = {
  workMode?: string;
  postedDate?: string;
  applicationEmail?: string;
};

export const openingType = defineType({
  name: "opening",
  title: "Opening",
  type: "document",
  fields: [
    defineField({
      name: "title",
      type: "string",
      description: 'e.g. "Media Specialist – Social Media Manager".',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "type",
      title: "Type of opening",
      type: "string",
      options: {
        list: [
          { title: "Internship", value: "internship" },
          { title: "Volunteer", value: "volunteer" },
          { title: "Staff position", value: "staff" },
          { title: "Other", value: "other" },
        ],
        layout: "radio",
      },
      initialValue: "internship",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "status",
      type: "string",
      description:
        'Open openings are listed first. "Closed" openings move to the collapsed "Closed openings" tab. An opening also moves there on its own once its closing date has passed.',
      options: {
        list: [
          { title: "Open", value: "open" },
          { title: "Coming soon", value: "coming-soon" },
          { title: "Closed", value: "closed" },
        ],
        layout: "radio",
      },
      initialValue: "open",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "description",
      type: "text",
      rows: 8,
      description: "What the role involves and who it suits. Leave a blank line between paragraphs.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "timeCommitment",
      title: "Time commitment",
      type: "string",
      description: 'e.g. "Semester (Fall/Spring), 4–6 hours a week".',
    }),
    defineField({
      name: "workMode",
      title: "Where the work happens",
      type: "string",
      options: {
        list: [
          { title: "In person", value: "in-person" },
          { title: "Remote", value: "remote" },
          { title: "Hybrid (in person and remote)", value: "hybrid" },
        ],
        layout: "radio",
      },
      initialValue: "remote",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "location",
      type: "string",
      description:
        'Required for in-person and hybrid openings. City and state, or a full street address, e.g. "Washington, DC". Search engines use it.',
      validation: (rule) =>
        rule.custom((location, context) => {
          const mode = (context.document as OpeningDoc | undefined)?.workMode;
          if ((mode === "in-person" || mode === "hybrid") && !location) {
            return "Add a location for in-person and hybrid openings.";
          }
          return true;
        }),
    }),
    defineField({
      name: "postedDate",
      title: "Date posted",
      type: "date",
      description: "Search engines use this for job listings.",
      initialValue: () => new Date().toISOString().slice(0, 10),
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "closingDate",
      title: "Closing date",
      type: "date",
      description:
        "Optional. The last day people can apply. After this date the opening moves to the Closed openings tab automatically (the site refreshes daily).",
      validation: (rule) =>
        rule.custom((closingDate, context) => {
          const posted = (context.document as OpeningDoc | undefined)?.postedDate;
          if (closingDate && posted && closingDate < posted) {
            return "The closing date can't be before the date posted.";
          }
          return true;
        }),
    }),
    defineField({
      name: "applicationEmail",
      title: "Send applications to",
      type: "string",
      description: "Applicants email their CV and details to this address.",
      initialValue: "omar@crockettfoundationdc.org",
      validation: (rule) => rule.required().email(),
    }),
    defineField({
      name: "additionalApplicationEmails",
      title: "Also send applications to",
      type: "array",
      description: "Optional. Extra addresses that should receive applications. Click Add item for each one.",
      of: [{ type: "string", validation: (rule) => rule.email() }],
      validation: (rule) =>
        rule.unique().custom((emails, context) => {
          const primary = (context.document as OpeningDoc | undefined)?.applicationEmail;
          if (primary && Array.isArray(emails) && emails.some((e) => String(e).toLowerCase() === primary.toLowerCase())) {
            return "This repeats the main address above.";
          }
          return true;
        }),
    }),
    defineField({
      name: "order",
      type: "number",
      description: "Lower numbers appear first among openings with the same status.",
      initialValue: 100,
      validation: (rule) => rule.required().integer(),
    }),
  ],
  orderings: [
    { title: "Display order", name: "orderAsc", by: [{ field: "order", direction: "asc" }] },
    { title: "Date posted, newest first", name: "postedDesc", by: [{ field: "postedDate", direction: "desc" }] },
  ],
  preview: {
    select: { title: "title", status: "status", type: "type" },
    prepare: ({ title, status, type }) => ({ title, subtitle: `${type ?? ""} · ${status ?? ""}` }),
  },
});
