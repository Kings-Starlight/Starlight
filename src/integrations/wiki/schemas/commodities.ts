import { z } from "zod";

/* -------------------------------------------------------------------------- */
/* Shared / summary schemas                                                   */
/* -------------------------------------------------------------------------- */

export const CommodityVersionSchema = z.object({
  name: z.string().optional(),
  uuid: z.uuidv4().optional(),
  web_url: z.string().optional(),
  link: z.string().optional(),
});

export const CommodityImageSchema = z.object({
  source: z.string().optional(),
  thumbnail_url: z.string().nullable().optional(),
  thumbnail_width: z.number().nullable().optional(),
  thumbnail_height: z.number().nullable().optional(),
  original_url: z.string().nullable().optional(),
  original_width: z.number().nullable().optional(),
  original_height: z.number().nullable().optional(),
});

export const CommodityLinkSchema = z.object({
  uuid: z.uuidv4().optional(),
  key: z.string().optional(),
  name: z.string().optional(),
  display_name: z.string().optional(),
  slug: z.string().optional(),
  description: z.string().nullable().optional(),
  tier: z.string().nullable().optional(),

  refined_version: CommodityVersionSchema.nullable().optional(),

  density_g_per_cc: z.number().nullable().optional(),
  instability: z.number().nullable().optional(),
  resistance: z.number().nullable().optional(),
  volatility: z.number().nullable().optional(),
  volatility_health_decay_per_second: z.number().nullable().optional(),

  box_sizes_scu: z.array(z.number()).optional(),

  validate_default_cargo_box: z.boolean().optional(),
  has_default_cargo_containers: z.boolean().optional(),

  is_mineable: z.boolean().optional(),
  has_ship_mineables: z.boolean().optional(),
  has_ground_vehicle_mineables: z.boolean().optional(),
  has_fps_mineables: z.boolean().optional(),
  has_harvestables: z.boolean().optional(),
  has_salvage: z.boolean().optional(),

  signature: z.number().nullable().optional(),
  kind: z.string().nullable().optional(),
  commodity_groups: z.array(z.string()).nullable().optional(),
  methods: z.array(z.string()).optional(),
  systems: z.array(z.string()).optional(),

  link: z.string().optional(),
  web_url: z.string().optional(),

  images: z.array(CommodityImageSchema).optional(),
});

/* -------------------------------------------------------------------------- */
/* List endpoint location schemas                                             */
/* -------------------------------------------------------------------------- */

export const CommodityIndexLocationEntrySchema = z.object({
  group_name: z.string().optional(),
  resource_kind: z.string().nullable().optional(),
  quality_min: z.number().nullable().optional(),
  quality_max: z.number().nullable().optional(),
  entry_count: z.number().optional(),
});

export const CommodityIndexLocationSchema = z.object({
  name: z.string().optional(),
  display_name: z.string().optional(),
  system: z.string().nullable().optional(),
  type: z.string().nullable().optional(),
  parent_name: z.string().nullable().optional(),
  parent_type: z.string().nullable().optional(),
  uuid: z.uuidv4().nullable().optional(),
  link: z.string().nullable().optional(),
  entries: z.array(CommodityIndexLocationEntrySchema).optional(),
});

export const CommoditySchema = CommodityLinkSchema.extend({
  locations: z.array(CommodityIndexLocationSchema).optional(),
});

/* -------------------------------------------------------------------------- */
/* Deposit / resource schemas                                                 */
/* -------------------------------------------------------------------------- */

export const AreaExceptionSchema = z.object({
  name: z.string().nullable().optional(),
  modifier: z.number().optional(),
});

export const AreaBoostSchema = z.object({
  name: z.string().nullable().optional(),
  global_modifier: z.number().nullable().optional(),
});

export const ClusteringParamSchema = z.object({
  min_size: z.number().nullable().optional(),
  max_size: z.number().nullable().optional(),
  min_proximity: z.number().nullable().optional(),
  max_proximity: z.number().nullable().optional(),
  relative_probability: z.number().nullable().optional(),
});

export const ClusteringSchema = z.object({
  key: z.string().nullable().optional(),
  min_size: z.number().nullable().optional(),
  max_size: z.number().nullable().optional(),
  min_proximity: z.number().nullable().optional(),
  max_proximity: z.number().nullable().optional(),
  probability: z.number().nullable().optional(),
  probability_percent: z.number().nullable().optional(),
  params: z.array(ClusteringParamSchema).optional(),
});

export const MaterialEntrySchema = z.object({
  key: z.string().nullable().optional(),
  name: z.string().nullable().optional(),
  uuid: z.uuidv4().nullable().optional(),
  is_current: z.boolean().optional(),

  quality_min: z.number().nullable().optional(),
  quality_max: z.number().nullable().optional(),
  quality_mean: z.number().nullable().optional(),
  quality_stddev: z.number().nullable().optional(),

  min_percentage: z.number().optional(),
  max_percentage: z.number().optional(),

  instability: z.number().nullable().optional(),
  resistance: z.number().nullable().optional(),

  group_probability: z.number().optional(),
  group_probability_percent: z.number().optional(),
  relative_probability: z.number().optional(),
  relative_probability_percent: z.number().optional(),

  quality_quantized_values: z.array(z.number()).nullable().optional(),
  quality_quantization: z.array(z.number()).nullable().optional(),
});

export const HarvestableSetupSchema = z.object({
  respawn_seconds: z.number().nullable().optional(),
  respawn_formatted: z.string().nullable().optional(),
  despawn_seconds: z.number().nullable().optional(),
  despawn_formatted: z.string().nullable().optional(),

  relative_probability: z.number().nullable().optional(),
  relative_probability_percent: z.number().nullable().optional(),

  respawn_multiplier: z.number().nullable().optional(),
  additional_wait_seconds: z.number().nullable().optional(),
  additional_wait_formatted: z.string().nullable().optional(),
});

export const DepositBaseSchema = z.object({
  key: z.string().optional(),
  label: z.string().optional(),
  signature: z.number().nullable().optional(),

  area_exceptions: z.array(AreaExceptionSchema).nullable().optional(),
  clustering: ClusteringSchema.nullable().optional(),
  harvestable_setup: HarvestableSetupSchema.nullable().optional(),

  provider_names: z.array(z.string()).optional(),
  materials: z.array(MaterialEntrySchema).optional(),

  quality_min: z.number().nullable().optional(),
  quality_max: z.number().nullable().optional(),

  relative_probability_min: z.number().nullable().optional(),
  relative_probability_max: z.number().nullable().optional(),
  relative_probability_min_percent: z.number().nullable().optional(),
  relative_probability_max_percent: z.number().nullable().optional(),
});

/* -------------------------------------------------------------------------- */
/* Commodity detail location / resource schemas                               */
/* -------------------------------------------------------------------------- */

export const CommodityDepositGroupSchema = DepositBaseSchema.extend({
  resource_uuid: z.uuidv4().nullable().optional(),
  group_name: z.string().optional(),
  resource_kind: z.string().nullable().optional(),
}).extend(CommodityLinkSchema.shape);

export const CommodityShowLocationSchema = CommodityLinkSchema.extend({
  name: z.string().optional(),
  designation: z.string().nullable().optional(),
  display_name: z.string().optional(),

  system: z.string().nullable().optional(),
  type: z.string().nullable().optional(),

  parent_name: z.string().nullable().optional(),
  parent_type: z.string().nullable().optional(),
  parent_uuid: z.uuidv4().nullable().optional(),

  uuid: z.uuidv4().nullable().optional(),
  link: z.string().nullable().optional(),

  group_probability: z.number().optional(),
  group_probability_percent: z.number().optional(),
  relative_probability: z.number().optional(),
  relative_probability_percent: z.number().optional(),

  quality_min: z.number().nullable().optional(),
  quality_max: z.number().nullable().optional(),

  areas: z.array(AreaBoostSchema).nullable().optional(),
  resources: z.array(CommodityDepositGroupSchema).optional(),
});

export const CommoditySystemGroupSchema = CommodityLinkSchema.extend({
  name: z.string().optional(),
  locations: z.array(CommodityShowLocationSchema).optional(),
});

/* -------------------------------------------------------------------------- */
/* Detail endpoint related entities                                          */
/* -------------------------------------------------------------------------- */

export const CommodityBlueprintSchema = z.object({
  key: z.string().optional(),
  output_name: z.string().optional(),
  output_item_uuid: z.uuidv4().nullable().optional(),
  craft_time_label: z.string().optional(),
  web_url: z.string().optional(),
  link: z.string().optional(),
});

export const CommodityItemSchema = z.object({
  name: z.string().optional(),
  uuid: z.uuidv4().nullable().optional(),
  type: z.string().nullable().optional(),
  type_label: z.string().nullable().optional(),
  sub_type: z.string().nullable().optional(),
  sub_type_label: z.string().nullable().optional(),
  size: z.number().nullable().optional(),
  web_url: z.string().nullable().optional(),
  link: z.string().nullable().optional(),
});

/* UEX price schema from the same OpenAPI definition */
export const CommodityUexPriceSchema = z.object({
  price_buy: z.number().nullable().optional(),
  price_sell: z.number().nullable().optional(),
  price_rent: z.number().nullable().optional(),
  terminal_id: z.number().nullable().optional(),
  terminal_code: z.string().nullable().optional(),
  terminal_name: z.string().nullable().optional(),
  starmap_location: z.unknown().nullable().optional(),
  date_updated: z.string().nullable().optional(),
  game_version: z.string().nullable().optional(),
  uex_link: z.string().nullable().optional(),
});

/* -------------------------------------------------------------------------- */
/* Commodity detail schema                                                    */
/* -------------------------------------------------------------------------- */

export const CommodityDetailSchema = CommodityLinkSchema.extend({
  locations: z.array(CommodityShowLocationSchema).optional(),
  systems_grouped: z.array(CommoditySystemGroupSchema).optional(),

  raw_versions: z.array(CommodityVersionSchema).nullable().optional(),

  blueprints: z.array(CommodityBlueprintSchema).nullable().optional(),
  items: z.array(CommodityItemSchema).nullable().optional(),

  uex_prices: z
    .object({
      purchase: z.array(CommodityUexPriceSchema).optional(),
    })
    .nullable()
    .optional(),
});

/* -------------------------------------------------------------------------- */
/* Inferred types                                                             */
/* -------------------------------------------------------------------------- */

export type Commodity = z.infer<typeof CommoditySchema>;
export type CommodityDetail = z.infer<typeof CommodityDetailSchema>;

export type CommodityIndexLocation = z.infer<typeof CommodityIndexLocationSchema>;

export type CommodityShowLocation = z.infer<typeof CommodityShowLocationSchema>;

export type CommodityDepositGroup = z.infer<typeof CommodityDepositGroupSchema>;

export type MaterialEntry = z.infer<typeof MaterialEntrySchema>;
