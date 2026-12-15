import { z } from "zod";

export const FieldType = z.enum(["string", "number", "boolean", "string_list"]);
export type FieldType = z.infer<typeof FieldType>;

export const FieldSpec = z.object({
  name: z.string().max(40).regex(/^\w+$/),
  type: FieldType,
  description: z.string().max(200).optional()
});
export type FieldSpec = z.infer<typeof FieldSpec>;

export const ExtractionRequest = z.object({
  text: z.string().trim().min(10).max(10000),
  fields: z
    .array(FieldSpec)
    .min(1)
    .max(15)
    .refine(
      fields => new Set(fields.map(f => f.name)).size === fields.length,
      "Field names must be unique"
    )
});

export type ExtractionRequest = z.infer<typeof ExtractionRequest>;
