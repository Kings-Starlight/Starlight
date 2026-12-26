import z from "zod";

export const ManufacturerSchema = z.object({
  name: z.string().nullable(),
  code: z.string().nullable(),
  uuid: z.string().nullable(),
  link: z.string().nullable(),
});
