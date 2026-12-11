import z from "zod";

export const GameVersionSchema = z.object({
  code: z.string(),
  channel: z.string(),
  released_at: z.string(),
  is_default: z.boolean(),
});

export const VersionChangelogSchema = z.object({
  from_version: GameVersionSchema,
  to_version: GameVersionSchema,
  summary: z.record(z.string(), z.object({ added: z.int(), removed: z.int(), modified: z.int() })),
});

export const VersionChangelogChangesSchema = z.object({
  entity_type: z.string(),
  entity_id: z.int(),
  change_type: z.literal(["modified", "added", "removed"]),
  column_changes: z.record(z.string(), z.object({ old: z.string(), new: z.string() })).nullable(),
  data_changes: z.record(z.string(), z.object({ old: z.int(), new: z.int() })).nullable(),
});
