import { z } from "zod";

// Similar to a typed Laravel FormRequest: one schema validates the input and
// also produces the TypeScript types (via z.infer).

const text = (max: number) =>
  z
    .string()
    .trim()
    .min(1)
    .max(max)
    .refine((s) => !/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/.test(s), "control characters not allowed");

export const layer = z.enum(["client", "service", "data", "cache", "infra", "external", "legacy"]);

const httpsUrl = z
  .string()
  .max(200)
  .regex(/^https:\/\/\S+$/)
  .refine((u) => {
    try {
      return new URL(u).protocol === "https:";
    } catch {
      return false;
    }
  }, "must be a valid https:// URL");

const archNode = z.strictObject({
  id: z.string().regex(/^[a-z0-9-]{1,32}$/),
  label: text(20),
  detail: text(24).optional(),
  layer,
  col: z.number().int().min(0).max(2),
  row: z.number().int().min(0).max(5),
});

const archEdge = z.strictObject({
  from: z.string(),
  to: z.string(),
  label: text(32).optional(),
  bidirectional: z.boolean().default(false),
});

export const caseStudySchema = z.strictObject({
  slug: z.string().max(60).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  title: text(80),
  company: text(80),
  role: text(60).optional(),
  period: text(40).optional(),
  kind: z.enum(["professional", "personal", "freelance"]),
  order: z.number().int().min(1).max(99),
  draft: z.boolean().default(false),
  tagline: text(160),
  // Unique because each tag is also its React key in TagList.
  stack: z
    .array(text(30))
    .min(1)
    .max(12)
    .superRefine((items, ctx) => {
      const seen = new Set<string>();
      items.forEach((item, i) => {
        if (seen.has(item)) {
          ctx.addIssue({ code: "custom", path: [i], message: `duplicate entry "${item}" (each stack item must be unique)` });
        }
        seen.add(item);
      });
    }),
  highlights: z
    .array(z.strictObject({ title: text(40), layer, points: z.array(text(220)).min(1).max(6) }))
    .min(1)
    .max(3),
  achievements: z
    .array(z.strictObject({ value: text(12).optional(), label: text(120) }))
    .min(2)
    .max(5),
  architecture: z.strictObject({
    caption: text(200),
    nodes: z.array(archNode).min(2).max(9),
    edges: z.array(archEdge).max(12),
  }),
  links: z.strictObject({ live: httpsUrl.optional(), source: httpsUrl.optional() }).optional(),
});

export type CaseStudyFrontmatter = z.infer<typeof caseStudySchema>;
export type Layer = z.infer<typeof layer>;
export type ArchNode = z.infer<typeof archNode>;
export type ArchEdge = z.infer<typeof archEdge>;
