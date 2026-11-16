// One-off: creates the two launch openings in Sanity. Safe to re-run
// (createIfNotExists never overwrites an edited document). Delete after use.
//
//   SANITY_WRITE_TOKEN=<editor token> NEXT_PUBLIC_SANITY_PROJECT_ID=... \
//   NEXT_PUBLIC_SANITY_DATASET=production node scripts/seed-openings.mjs [--dry-run]

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production";
const token = process.env.SANITY_WRITE_TOKEN;
const dryRun = process.argv.includes("--dry-run");

const common = {
  _type: "opening",
  type: "internship",
  status: "open",
  timeCommitment: "Semester (Fall/Spring), 4–6 hours a week",
  workMode: "remote",
  postedDate: "2026-11-16",
  applicationEmail: "omar@crockettfoundationdc.org",
  additionalApplicationEmails: [],
  order: 100,
};

const documents = [
  {
    ...common,
    _id: "opening-media-specialist-interview-conductor",
    title: "Media Specialist – Interview Conductor",
    description:
      "Help advance the mission of The Crockett Foundation by conducting interviews that tell the stories of our community, scholars, and partners.",
  },
  {
    ...common,
    _id: "opening-media-specialist-social-media-manager",
    title: "Media Specialist – Social Media Manager",
    description:
      "Help advance the mission of The Crockett Foundation by managing our social media presence and sharing our work with a wider audience.",
  },
];

console.log(JSON.stringify(documents, null, 2));
if (dryRun) process.exit(0);
if (!projectId || !token) {
  console.error("Set NEXT_PUBLIC_SANITY_PROJECT_ID and SANITY_WRITE_TOKEN.");
  process.exit(1);
}

const response = await fetch(`https://${projectId}.api.sanity.io/v2026-10-01/data/mutate/${dataset}`, {
  method: "POST",
  headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
  body: JSON.stringify({ mutations: documents.map((doc) => ({ createIfNotExists: doc })) }),
});
console.log(response.status, await response.text());
