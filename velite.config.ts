import { COUNTRIES } from "./features/landing/data/countries";
import { defineConfig, s } from "velite";

const visaType = s.enum(["study", "work", "visit", "business", "family"]);
const requirement = s.object({
  visaType,
  intro: s.string().optional(),
  items: s.array(s.string()).min(3),
});

const destination = s
  .object({
    slug: s.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    name: s.string(),
    code: s.string().length(2),
    region: s.enum(["North America", "Europe", "Asia", "Middle East", "Oceania"]),
    status: s.enum(["draft", "published"]),
    popular: s.boolean().default(false),
    order: s.number().int().optional(),
    summary: s.string().max(160).optional(),
    heroImage: s.string().optional(),
    heroImageAlt: s.string().optional(),
    visaTypes: s.array(visaType).optional(),
    seo: s.object({ title: s.string().max(60), description: s.string().max(155) }).optional(),
    requirements: s.array(requirement).optional(),
    process: s.array(s.object({ title: s.string(), text: s.string() })).optional(),
    documents: s.array(s.string()).optional(),
    faqs: s.array(s.object({ q: s.string(), a: s.string() })).optional(),
    related: s.array(s.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)).max(4).optional(),
    lastReviewed: s.isodate().optional(),
    body: s.mdx(),
    source: s.path(),
  })
  .superRefine((item, ctx) => {
    const country = COUNTRIES.find((candidate) => candidate.slug === item.slug);
    if (!country || country.name !== item.name || country.code !== item.code || country.region !== item.region) {
      ctx.addIssue({ code: "custom", path: ["slug"], message: "Country identity must match countries.ts." });
    }
    if (!item.source.endsWith(item.slug)) {
      ctx.addIssue({ code: "custom", path: ["slug"], message: "Slug must match the MDX filename." });
    }
    if (item.status !== "published") return;
    const checks = [
      [item.summary, "summary"],
      [item.visaTypes?.length, "visaTypes"],
      [item.seo, "seo"],
      [item.requirements?.length, "requirements"],
      [item.process?.length, "process"],
      [item.documents && item.documents.length >= 4, "documents"],
      [item.faqs && item.faqs.length >= 3, "faqs"],
      [item.lastReviewed, "lastReviewed"],
    ] as const;
    for (const [value, field] of checks) {
      if (!value) ctx.addIssue({ code: "custom", path: [field], message: `Published destination requires ${field}.` });
    }
  });

export default defineConfig({
  root: "content",
  strict: true,
  output: { data: ".velite", clean: true },
  collections: { destinations: { name: "Destination", pattern: "destinations/*.mdx", schema: destination } },
});
