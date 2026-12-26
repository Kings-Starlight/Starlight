import z from "zod";

export const SearchSchema = z.array(
  z.object({
    type: z.string(),
    label: z.string(),
    results: z.array(
      z.object({
        name: z.string(),
        class_name: z.string(),
        classification: z.string().nullable().optional(),
        classification_label: z.string().nullable().optional(),
        item_type_label: z.string().nullable().optional(),
        extra_label: z.string().nullable().optional(),
        web_url: z.string(),
        api_url: z.string(),
      }),
    ),
  }),
);
