import { z } from "zod";

/**
 * Clinical text is versioned data, never written inside a screen.
 * The schema makes it impossible to publish an item without a source and a status.
 */
export const sourceSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  url: z.url({ protocol: /^https$/ }),
  /** Approval date printed on the document; null when the document does not show one. */
  documentDate: z.iso.date().nullable(),
  accessedOn: z.iso.date(),
});

const reviewSchema = z.discriminatedUnion("status", [
  z.object({ status: z.literal("draft") }),
  z.object({
    status: z.literal("reviewed"),
    reviewerName: z.string().min(1),
    /** Professional registry, e.g. "CRM-SP 000000". */
    reviewerRegistry: z.string().min(1),
    reviewedOn: z.iso.date(),
  }),
]);

export const clinicalItemSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string().min(1),
  text: z.string().min(1),
  /** Phone number printed in the source, shown as a call link. */
  phone: z
    .string()
    .regex(/^[\d ]+$/)
    .optional(),
  presentations: z.array(z.enum(["pen", "vial"])).min(1),
  source: sourceSchema,
  section: z.string().min(1),
  /** A second official source, for what the leaflet names and does not describe. */
  support: z.object({ source: sourceSchema, section: z.string().min(1) }).optional(),
  review: reviewSchema,
});

export type ClinicalSource = z.infer<typeof sourceSchema>;
export type ClinicalItem = z.infer<typeof clinicalItemSchema>;
