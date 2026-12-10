import z from "zod";

export const FactionMiniSchema = z.object({
  uuid: z.uuidv4(),
  name: z.string(),
  faction_type: z.string(),
  lawful: z.boolean().nullable(),
  is_npc: z.boolean(),
  has_reputation: z.boolean(),
  link: z.string(),
});

export const FactionSchema = FactionMiniSchema.extend({
  description: z.string(),
  default_reaction: z.string(),
  able_to_arrest: z.boolean(),
  polices_lawful_trespass: z.boolean(),
  polices_criminality: z.boolean(),
  no_legal_rights: z.boolean(),
  headquarters: z.string().nullable(),
  founded: z.string().nullable(),
  leadership: z.string().nullable(),
  area: z.string().nullable(),
  focus: z.string().nullable(),
  sort_order_scope: z.string().nullable(),
  reputation_ladder: z
    .object({
      uuid: z.uuidv4().nullable().optional(),
      name: z.string().nullable().optional(),
      faction_type: z.string().nullable().optional(),
      lawful: z.boolean().nullable().optional(),
      is_npc: z.boolean().nullable().optional(),
      has_reputation: z.boolean().nullable().optional(),
      link: z.string().nullable().optional(),
      scope_name: z.string(),
      display_name: z.string(),
      reputation_ceiling: z.int(),
      initial_reputation: z.int(),
      standings: z.array(
        z.object({
          uuid: z.uuidv4().nullable().optional(),
          name: z.string().nullable().optional(),
          faction_type: z.string().nullable().optional(),
          lawful: z.boolean().nullable().optional(),
          is_npc: z.boolean().nullable().optional(),
          has_reputation: z.boolean().nullable().optional(),
          link: z.string().nullable().optional(),
          display_name: z.string().nullable(),
          min_reputation: z.int().nullable(),
          drift_reputation: z.int().nullable(),
          drift_time_hours: z.int().nullable(),
          gated: z.boolean().nullable(),
        }),
      ),
    })
    .nullable()
    .optional(),
});
