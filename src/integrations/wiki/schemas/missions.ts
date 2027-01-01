import z from "zod";

export const MissionMiniSchema = z.object({
  uuid: z.string().optional().nullable(),
  title: z.string().optional().nullable(),
  slug: z.string().optional().nullable(),
});

export const MissionSchema = z.object({
  uuid: z.uuidv4(),
  debug_name: z.string(),
  title: z.string(),
  description: z.string(),
  description_html: z.string(),
  description_variants: z.array(z.string()).nullable(),
  mission_type: z.string(),
  mission_giver: z.string(),
  game_version: z.string(),
  reward_items: z.any().nullable(),
  web_url: z.string(),
  faction: z
    .object({
      name: z.string(),
      uuid: z.uuidv4(),
      faction_type: z.string(),
      lawful: z.boolean(),
      is_npc: z.boolean(),
      has_reputation: z.boolean(),
      headquarters: z.string(),
      area: z.string(),
      focus: z.string(),
      founded: z.string(),
      leadership: z.string(),
      link: z.string(),
      reputation_ladder: z.object({
        scope_name: z.string(),
        standings: z.array(
          z.object({
            name: z.string(),
            display_name: z.string(),
            min_reputation: z.number(),
          }),
        ),
      }),
    })
    .nullable(),
  rank_index: z.number().nullable(),
  illegal: z.boolean(),
  legality_label: z.string(),
  shareable: z.boolean(),
  once_only: z.boolean(),
  available_in_prison: z.boolean(),
  not_for_release: z.boolean(),
  work_in_progress: z.boolean(),
  has_combat: z.boolean(),
  has_defend_objective: z.boolean(),
  enemy_count_min: z.number().nullable(),
  enemy_count_max: z.number().nullable(),
  min_crime_stat: z.number().nullable(),
  max_crime_stat: z.number().nullable(),
  reward_min: z.number().nullable(),
  reward_max: z.number().nullable(),
  reward_currency: z.string().nullable(),
  time_to_complete_minutes: z.number().nullable(),
  star_systems: z.array(z.string()),
  cooldown: z.object({
    label: z.string(),
    personal_seconds: z.number(),
    abandoned_seconds: z.number(),
    personal_variation_seconds: z.number(),
    abandoned_variation_seconds: z.number(),
  }),
  lifetime: z.object({
    label: z.string(),
    respawn_time_seconds: z.number(),
    max_instances: z.number(),
    respawn_time_variation_seconds: z.number(),
    max_instances_per_player: z.number(),
  }),
  reaccept_after_failing: z.boolean(),
  reaccept_after_abandoning: z.boolean(),
  blueprints: z
    .array(
      z.object({
        drop_chance: z.number(),
        drop_chance_percent: z.number(),
        pool_uuid: z.string(),
        items: z.array(
          z.object({
            name: z.string(),
            uuid: z.uuidv4(),
            item_link: z.string(),
            blueprint_link: z.string(),
            web_item_link: z.string(),
            web_blueprint_link: z.string(),
          }),
        ),
      }),
    )
    .nullable(),
  reward_groups: z
    .array(
      z.object({
        group_index: z.number(),
        weight: z.number(),
        award_only_to_mission_owner: z.boolean(),
        items: z.array(
          z.object({
            name: z.string(),
            uuid: z.uuidv4(),
            amount: z.number(),
            send_to_home: z.boolean(),
            link: z.string(),
            web_url: z.string(),
          }),
        ),
      }),
    )
    .nullable(),
  combat: z
    .object({
      summary: z.object({
        total: z.object({
          min: z.number(),
          max: z.number(),
        }),
        by_group: z.array(
          z.object({
            group_name: z.string(),
            min: z.number(),
            max: z.number(),
          }),
        ),
      }),
      spawns: z.array(
        z.object({
          role: z.string().nullable(),
          weight: z.number().nullable(),
          group_name: z.string(),
          spawn_kind: z.string(),
          concurrent_amount: z.number().nullable(),
          ships: z.array(
            z.object({
              class_name: z.string(),
              name: z.string(),
            }),
          ),
        }),
      ),
      aggregated_spawns: z.array(
        z.object({
          role: z.string(),
          group_name: z.string(),
          spawn_kind: z.string(),
          concurrent_min: z.number().nullable(),
          concurrent_max: z.number().nullable(),
          weight: z.number().nullable(),
          ships: z.array(
            z.object({
              class_name: z.string(),
              name: z.string(),
            }),
          ),
        }),
      ),
    })
    .nullable(),
  completion_tags: z
    .array(
      z.object({
        name: z.string(),
        unlocks_missions: z.array(
          z.object({
            uuid: z.uuidv4(),
            title: z.string(),
            link: z.string(),
            web_url: z.string(),
          }),
        ),
      }),
    )
    .nullable(),
  reputation_gained: z
    .array(
      z.object({
        tier: z.string(),
        scope: z.string(),
        amount: z.number(),
        faction: z.string(),
        faction_uuid: z.uuidv4(),
      }),
    )
    .nullable(),
  reputation_lost: z
    .array(
      z.object({
        tier: z.string(),
        scope: z.string(),
        amount: z.number(),
        faction: z.string(),
        faction_uuid: z.uuidv4(),
      }),
    )
    .nullable(),
  hauling_orders: z
    .array(
      z.object({
        kind: z.string(),
        name: z.string(),
        uuid: z.uuidv4(),
        items: z.array(
          z.object({
            name: z.string(),
            uuid: z.uuidv4(),
            link: z.string(),
            web_url: z.string(),
          }),
        ),
        max_scu: z.number(),
        min_scu: z.number(),
        max_amount: z.number().nullable().optional(),
        min_amount: z.number().nullable().optional(),
        max_container_size: z.number(),
        link: z.string(),
        web_url: z.string(),
        or_options: z.array(z.array(z.string())).optional(),
      }),
    )
    .nullable(),
  cost: z.number().nullable(),
  max_players_per_instance: z.number(),
  fail_if_became_criminal: z.boolean(),
  min_standing: z
    .object({
      name: z.string(),
      min_reputation: z.number(),
    })
    .nullable(),
  max_standing: z
    .object({
      name: z.string(),
      min_reputation: z.number(),
    })
    .nullable(),
  reputation_prerequisite: z
    .object({
      faction: z.string().nullable(),
      faction_uuid: z.uuidv4(),
      scope: z.string(),
      scope_uuid: z.uuidv4(),
      min_standing: z.object({
        name: z.string(),
        min_reputation: z.number(),
      }),
      max_standing: z.object({
        name: z.string(),
        min_reputation: z.number(),
      }),
    })
    .nullable()
    .optional(),
  mission_tokens: z.record(z.string(), z.array(z.string())).nullable(),
  deadline: z
    .object({
      auto_end: z.boolean().nullable(),
      end_reason: z.string(),
      completion_time_minutes: z.number(),
      result_after_timer: z.string(),
    })
    .nullable(),
  broker_reputation_prerequisites: z
    .object({
      max_wanted_level: z.number(),
      min_wanted_level: z.number(),
    })
    .nullable(),
  entity_spawns: z
    .array(
      z.object({
        tags: z.array(z.string()),
        amount: z.number(),
        weight: z.number(),
        group_name: z.string(),
        markup_tags: z.array(z.string()),
        negative_tags: z.array(z.string()),
        merged_tags: z.array(z.string()),
      }),
    )
    .nullable(),
  hidden_in_mobiglas: z.boolean().nullable(),
  notify_on_available: z.boolean().nullable(),
  reward_scope: z.string(),
  reputation_amount: z.number().nullable(),
  version: z.string(),
  starmap_locations: z.array(
    z.object({
      purpose: z.string(),
      locations: z.array(
        z.object({
          uuid: z.uuidv4(),
          name: z.string(),
          system: z.string(),
          type: z.string(),
          link: z.string(),
          web_url: z.string(),
        }),
      ),
    }),
  ),
  prerequisite_groups: z.array(
    z.object({
      required_count: z.number(),
      required_tags: z.array(
        z.object({
          name: z.string(),
          uuid: z.uuidv4(),
        }),
      ),
      excluded_tags: z.array(
        z.object({
          name: z.string(),
          uuid: z.uuidv4(),
        }),
      ),
      missions: z.array(
        z.object({
          uuid: z.uuidv4(),
          title: z.string(),
          mission_type: z.string(),
          variant_count: z.number().optional(),
          variants: z
            .array(
              z.object({
                uuid: z.uuidv4(),
                link: z.string(),
                web_url: z.string(),
              }),
            )
            .optional(),
          link: z.string(),
          web_url: z.string(),
        }),
      ),
    }),
  ),
  unlock_groups: z.array(
    z.object({
      tag_name: z.string(),
      tag_uuid: z.uuidv4(),
      missions: z.array(
        z.object({
          uuid: z.uuidv4(),
          title: z.string(),
          mission_type: z.string(),
          variant_count: z.number().optional(),
          variants: z
            .array(
              z.object({
                uuid: z.uuidv4(),
                link: z.string(),
                web_url: z.string(),
              }),
            )
            .optional(),
          link: z.string(),
          web_url: z.string(),
        }),
      ),
    }),
  ),
  merged_locations: z
    .object({
      availability: z
        .array(
          z.object({
            link: z.string(),
            name: z.string(),
            system: z.string(),
            type: z.string(),
            uuid: z.uuidv4(),
            web_url: z.string(),
          }),
        )
        .optional(),
    })
    .loose(),
  has_rewards: z.boolean(),
  has_combat_section: z.boolean(),
  has_locations: z.boolean(),
  has_chain: z.boolean(),
  has_blueprints: z.boolean(),
  released: z.boolean(),
  link: z.string(),
  rental_ships: z
    .array(
      z.object({
        uuid: z.string(),
        name: z.string(),
        class_name: z.string(),
        career: z.string(),
        role: z.string(),
        size_class: z.number(),
        is_vehicle: z.boolean(),
        is_gravlev: z.boolean(),
        is_spaceship: z.boolean(),
        is_power_suit: z.boolean(),
        manufacturer: z.object({
          name: z.string(),
          code: z.string(),
          uuid: z.string(),
          link: z.string(),
        }),
        link: z.string(),
        web_url: z.string(),
        updated_at: z.string(),
        version: z.string(),
        deprecated_fields: z.record(z.string(), z.string()),
        resource: z.object({
          type: z.string(),
          uuid: z.uuidv4(),
          slug: z.string(),
          api_url: z.string(),
          web_url: z.string(),
          version: z.string(),
        }),
      }),
    )
    .nullable()
    .optional(),
});
