import { z } from "zod";

const AmmunitionSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        uuid: z.string().nullable().optional(),
        speed: z.number().nullable().optional(),
        lifetime: z.number().nullable().optional(),
        range: z.number().nullable().optional(),
        size: z.number().int().nullable().optional(),
        capacity: z.number().int().nullable().optional(),
        initial_capacity: z.number().int().nullable().optional(),
        damage_falloff_level_1: z.number().nullable().optional(),
        damage_falloff_level_2: z.number().nullable().optional(),
        damage_falloff_level_3: z.number().nullable().optional(),
        max_penetration_thickness: z.number().nullable().optional(),
        penetration: z
          .object({
            base_distance: z.number().nullable().optional(),
            near_radius: z.number().nullable().optional(),
            far_radius: z.number().nullable().optional(),
            angle: z.number().nullable().optional(),
          })
          .loose()
          .nullable()
          .optional(),
        impact_damage: z.array(WeaponDamageEntrySchema).nullable().optional(),
        detonation_damage: z.array(WeaponDamageEntrySchema).nullable().optional(),
        impact_damage_map: z
          .object({
            physical: z.number().nullable().optional(),
            energy: z.number().nullable().optional(),
            distortion: z.number().nullable().optional(),
            thermal: z.number().nullable().optional(),
            biochemical: z.number().nullable().optional(),
            stun: z.number().nullable().optional(),
          })
          .loose()
          .nullable()
          .optional(),
        detonation_damage_map: z
          .object({
            physical: z.number().nullable().optional(),
            energy: z.number().nullable().optional(),
            distortion: z.number().nullable().optional(),
            thermal: z.number().nullable().optional(),
            biochemical: z.number().nullable().optional(),
            stun: z.number().nullable().optional(),
          })
          .loose()
          .nullable()
          .optional(),
        explosion_radius: z
          .object({
            min: z.number().nullable().optional(),
            max: z.number().nullable().optional(),
          })
          .loose()
          .nullable()
          .optional(),
        impulse_scale: z.number().nullable().optional(),
        bullet_type: z.number().int().nullable().optional(),
        damage_drop_min_distance: z
          .object({
            physical: z.number().nullable().optional(),
            energy: z.number().nullable().optional(),
            distortion: z.number().nullable().optional(),
            thermal: z.number().nullable().optional(),
            biochemical: z.number().nullable().optional(),
            stun: z.number().nullable().optional(),
            total: z.number().nullable().optional(),
          })
          .loose()
          .nullable()
          .optional(),
        damage_drop_per_meter: z
          .object({
            physical: z.number().nullable().optional(),
            energy: z.number().nullable().optional(),
            distortion: z.number().nullable().optional(),
            thermal: z.number().nullable().optional(),
            biochemical: z.number().nullable().optional(),
            stun: z.number().nullable().optional(),
            total: z.number().nullable().optional(),
          })
          .loose()
          .nullable()
          .optional(),
        damage_drop_min_damage: z
          .object({
            physical: z.number().nullable().optional(),
            energy: z.number().nullable().optional(),
            distortion: z.number().nullable().optional(),
            thermal: z.number().nullable().optional(),
            biochemical: z.number().nullable().optional(),
            stun: z.number().nullable().optional(),
            total: z.number().nullable().optional(),
          })
          .loose()
          .nullable()
          .optional(),
        bullet_impulse_falloff: z
          .object({
            min_distance: z.number().nullable().optional(),
            drop_falloff: z.number().nullable().optional(),
            max_falloff: z.number().nullable().optional(),
          })
          .loose()
          .nullable()
          .optional(),
        bullet_electron: z
          .object({
            jump_range: z.number().nullable().optional(),
            maximum_jumps: z.number().int().nullable().optional(),
            residual_charge_multiplier: z.number().nullable().optional(),
          })
          .loose()
          .nullable()
          .optional(),
        conversion_rate: z.number().int().nullable().optional(),
        damage_falloffs: z
          .object({
            min_distance: AmmunitionDamageFalloffSchema.nullable().optional(),
            per_meter: AmmunitionDamageFalloffSchema.nullable().optional(),
            min_damage: AmmunitionDamageFalloffSchema.nullable().optional(),
          })
          .loose()
          .nullable()
          .optional(),
        piercability: z.record(z.string(), z.unknown()).nullable().optional(),
      })
      .loose(),
);

const AmmunitionDamageFalloffSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        Physical: z.number().nullable().optional(),
        Energy: z.number().nullable().optional(),
        Distortion: z.number().nullable().optional(),
        Thermal: z.number().nullable().optional(),
        Biochemical: z.number().nullable().optional(),
        Stun: z.number().nullable().optional(),
      })
      .loose(),
);

const BlueprintSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        uuid: z.string().uuid().optional(),
        key: z.string().optional(),
        category_uuid: z.string().uuid().optional(),
        output_item_uuid: z.string().uuid().optional(),
        output_name: z.string().nullable().optional(),
        output_class: z.string().nullable().optional(),
        craft_time_seconds: z.number().int().nullable().optional(),
        craft_time_label: z.string().nullable().optional(),
        is_available_by_default: z.boolean().optional(),
        game_version: z.string().nullable().optional(),
        ingredient_count: z.number().int().optional(),
        unlocking_missions_count: z.number().int().optional(),
        ingredients: z.array(BlueprintIngredientSchema).optional(),
        dismantle_returns: z.array(BlueprintDismantleReturnSummarySchema).optional(),
        output: BlueprintOutputSchema.optional(),
        dismantle: BlueprintDismantleSchema.optional(),
        requirement_groups: z.array(BlueprintRequirementGroupSchema).optional(),
        summary_properties: z.array(BlueprintSummaryPropertySchema).optional(),
        unlocking_missions: z.array(BlueprintUnlockingMissionSchema).optional(),
        unlocking_missions_grouped: z.array(BlueprintUnlockingMissionsGroupedSchema).optional(),
        aspects: BlueprintAspectsSchema.optional(),
        tiers: z.array(BlueprintTierSchema).optional(),
        link: z.url().optional(),
        web_url: z.url().optional(),
        output_item_web_url: z.url().nullable().optional(),
      })
      .loose(),
);

const BlueprintAspectSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        key: z.string().optional(),
        name: z.string().optional(),
        required_count: z.number().int().nullable().optional(),
        selection_group: BlueprintAspectSelectionGroupSchema.nullable().optional(),
        input: BlueprintAspectInputSchema.optional(),
        modifiers: z.array(BlueprintModifierSchema).optional(),
        initial_quality: z.number().int().optional(),
        slider_min: z.number().int().optional(),
        slider_max: z.number().int().optional(),
        has_modifiers: z.boolean().optional(),
        has_dynamic_modifiers: z.boolean().optional(),
        is_selected: z.boolean().optional(),
      })
      .loose(),
);

const BlueprintAspectGroupSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        key: z.string().optional(),
        name: z.string().optional(),
        display_name: z.string().nullable().optional(),
        required_count: z.number().int().optional(),
        option_count: z.number().int().optional(),
        is_choice_group: z.boolean().optional(),
        selected_count: z.number().int().optional(),
        aspect_indexes: z.array(z.number().int()).optional(),
      })
      .loose(),
);

const BlueprintAspectInputSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        kind: z.string().optional(),
        uuid: z.string().uuid().nullable().optional(),
        name: z.string().optional(),
        quantity: z.number().nullable().optional(),
        quantity_scu: z.number().nullable().optional(),
        min_quality: z.number().int().optional(),
        web_url: z.url().nullable().optional(),
      })
      .loose(),
);

const BlueprintAspectSelectionGroupSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        key: z.string().optional(),
        name: z.string().optional(),
        required_count: z.number().int().optional(),
        option_count: z.number().int().optional(),
      })
      .loose(),
);

const BlueprintAspectsSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        aspects: z.array(BlueprintAspectSchema).optional(),
        aspect_groups: z.array(BlueprintAspectGroupSchema).optional(),
        has_interactive_aspects: z.boolean().optional(),
      })
      .loose(),
);

const BlueprintDismantleSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        time_seconds: z.number().int().nullable().optional(),
        time_label: z.string().nullable().optional(),
        efficiency: z.number().nullable().optional(),
      })
      .loose(),
);

const BlueprintDismantleReturnSummarySchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        name: z.string().nullable().optional(),
        resource_type_uuid: z.string().uuid().nullable().optional(),
        quantity_scu: z.number().nullable().optional(),
        link: z.url().nullable().optional(),
        web_url: z.url().nullable().optional(),
      })
      .loose(),
);

const BlueprintIngredientSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        name: z.string().nullable().optional(),
        kind: z.enum(["resource", "item"]).nullable().optional(),
        resource_type_uuid: z.string().uuid().nullable().optional(),
        item_uuid: z.string().uuid().nullable().optional(),
        quantity_scu: z.number().nullable().optional(),
        quantity: z.number().nullable().optional(),
        link: z.url().nullable().optional(),
        web_url: z.url().nullable().optional(),
      })
      .loose(),
);

const BlueprintModifierSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        property_key: z.string().optional(),
        property_uuid: z.string().uuid().nullable().optional(),
        label: z.string().optional(),
        better_when: z.enum(["higher", "lower", "neutral"]).nullable().optional(),
        quality_range: BlueprintModifierQualityRangeSchema.optional(),
        modifier_range: BlueprintModifierRangeSchema.optional(),
        value_range_type: z.enum(["linear"]).nullable().optional(),
        value_segments: z
          .array(
            z
              .object({
                quality_min: z.number().int().optional(),
                quality_max: z.number().int().optional(),
                modifier_at_start: z.number().optional(),
                modifier_at_end: z.number().optional(),
              })
              .loose(),
          )
          .nullable()
          .optional(),
      })
      .loose(),
);

const BlueprintModifierQualityRangeSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        min: z.number().nullable().optional(),
        max: z.number().nullable().optional(),
      })
      .loose(),
);

const BlueprintModifierRangeSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        at_min_quality: z.number().nullable().optional(),
        at_max_quality: z.number().nullable().optional(),
      })
      .loose(),
);

const BlueprintOutputSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        uuid: z.string().uuid().nullable().optional(),
        name: z.string().nullable().optional(),
        class: z.string().nullable().optional(),
        type: z.string().nullable().optional(),
        type_label: z.string().nullable().optional(),
        sub_type: z.string().nullable().optional(),
        subtype: z.string().nullable().optional(),
        grade: z.string().or(z.number()).nullable().optional(),
        item_web_url: z.url().nullable().optional(),
      })
      .loose(),
);

const BlueprintRequirementChildSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        key: z.string().nullable().optional(),
        kind: z.enum(["group", "resource", "item"]).nullable().optional(),
        uuid: z.string().uuid().nullable().optional(),
        name: z.string().nullable().optional(),
        required_count: z.number().int().nullable().optional(),
        quantity: z.number().nullable().optional(),
        quantity_scu: z.number().nullable().optional(),
        min_quality: z.number().int().nullable().optional(),
        modifiers: z.array(BlueprintModifierSchema).optional(),
        children: z.array(BlueprintRequirementChildSchema).nullable().optional(),
      })
      .loose(),
);

const BlueprintRequirementGroupSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        key: z.string().nullable().optional(),
        name: z.string().nullable().optional(),
        kind: z.enum(["group"]).optional(),
        required_count: z.number().int().nullable().optional(),
        modifiers: z.array(BlueprintModifierSchema).optional(),
        children: z.array(BlueprintRequirementChildSchema).optional(),
      })
      .loose(),
);

const BlueprintRequirementNodeSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        kind: z.enum(["root", "group", "resource", "item"]).nullable().optional(),
        key: z.string().nullable().optional(),
        name: z.string().nullable().optional(),
        uuid: z.string().uuid().nullable().optional(),
        required_count: z.number().int().nullable().optional(),
        quantity: z.number().nullable().optional(),
        quantity_scu: z.number().nullable().optional(),
        min_quality: z.number().int().nullable().optional(),
        modifiers: z.array(BlueprintModifierSchema).nullable().optional(),
        children: z.array(BlueprintRequirementNodeSchema).nullable().optional(),
      })
      .loose(),
);

const BlueprintSummaryPropertySchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        property_key: z.string().optional(),
        property_uuid: z.string().uuid().nullable().optional(),
        label: z.string().optional(),
        better_when: z.enum(["higher", "lower", "neutral"]).nullable().optional(),
      })
      .loose(),
);

const BlueprintTierSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        tier_index: z.number().int().nullable().optional(),
        craft_time_seconds: z.number().int().nullable().optional(),
        requirements: BlueprintRequirementNodeSchema.nullable().optional(),
      })
      .loose(),
);

const BlueprintUnlockingMissionSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        title: z.string().nullable().optional(),
        debug_name: z.string().nullable().optional(),
        reward_scope: z.string().nullable().optional(),
        chance: z.number().nullable().optional(),
        web_url: z.url().nullable().optional(),
      })
      .loose(),
);

const BlueprintUnlockingMissionsGroupedSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        label: z.string().optional(),
        chance: z.number().nullable().optional(),
        missions: z.array(BlueprintUnlockingMissionsGroupedEntrySchema).optional(),
      })
      .loose(),
);

const BlueprintUnlockingMissionsGroupedEntrySchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        title: z.string().optional(),
        reward_scope: z.string().nullable().optional(),
        count: z.number().int().optional(),
        web_url: z.url().nullable().optional(),
      })
      .loose(),
);

const BombSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        arm_time: z.number().nullable().optional(),
        ignite_time: z.number().nullable().optional(),
        collision_delay_time: z.number().nullable().optional(),
        explosion_safety_distance: z.number().nullable().optional(),
        explosion_radius_min: z.number().nullable().optional(),
        explosion_radius_max: z.number().nullable().optional(),
        maximum_drop_angle: z.number().nullable().optional(),
        damage: z.number().nullable().optional(),
        damage_total: z.number().nullable().optional(),
        damages: z.array(WeaponDamageSchema).nullable().optional(),
        explosion: z
          .object({
            requires_launcher: z.boolean().or(z.number()).nullable().optional(),
            radius_min: z.number().nullable().optional(),
            radius_max: z.number().nullable().optional(),
            safety_distance: z.number().nullable().optional(),
            proximity: z.number().nullable().optional(),
          })
          .loose()
          .nullable()
          .optional(),
        delays: z
          .object({
            arm_time: z.number().nullable().optional(),
            ignite_time: z.number().nullable().optional(),
            collision_delay_time: z.number().nullable().optional(),
          })
          .loose()
          .nullable()
          .optional(),
        damage_map: z
          .object({
            physical: z.number().nullable().optional(),
            energy: z.number().nullable().optional(),
            distortion: z.number().nullable().optional(),
            thermal: z.number().nullable().optional(),
            biochemical: z.number().nullable().optional(),
            stun: z.number().nullable().optional(),
          })
          .loose()
          .nullable()
          .optional(),
      })
      .loose(),
);

const CanonicalResourceMetaSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        type: z
          .enum(["blueprint", "commodity", "item", "location", "mission", "vehicle"])
          .optional(),
        uuid: z.string().optional(),
        slug: z.string().nullable().optional(),
        api_url: z.string().optional(),
        web_url: z.string().optional(),
        version: z.string().nullable().optional(),
      })
      .loose(),
);

const ClothingSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        clothing_type: z.string().nullable().optional(),
        slot: z.string().nullable().optional(),
        type: z.string().nullable().optional(),
        resistances: z
          .array(
            z
              .object({
                type: z.string().nullable().optional(),
                multiplier: z.number().nullable().optional(),
                threshold: z.number().nullable().optional(),
              })
              .loose(),
          )
          .nullable()
          .optional(),
        temp_resistance_min: z.number().nullable().optional(),
        temp_resistance_max: z.number().nullable().optional(),
        radiation_resistance: RadiationResistanceSchema.nullable().optional(),
        gforce_resistance: z.number().nullable().optional(),
      })
      .loose(),
);

const CoolerSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        cooling_rate: z.number().nullable().optional(),
        suppression_ir_factor: z.number().nullable().optional(),
        suppression_heat_factor: z.number().nullable().optional(),
        coolant_segment_generation: z.number().nullable().optional(),
      })
      .loose(),
);

const CounterMeasureSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        type: z.string().nullable().optional(),
        signature: z
          .object({
            infrared: z.number().nullable().optional(),
            cross_section: z.number().nullable().optional(),
            electromagnetic: z.number().nullable().optional(),
            decibel: z.number().nullable().optional(),
          })
          .loose()
          .nullable()
          .optional(),
      })
      .loose(),
);

const EmpSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        distortion_damage: z.number().nullable().optional(),
        emp_radius: z.number().nullable().optional(),
        min_emp_radius: z.number().nullable().optional(),
        charge_duration: z.number().nullable().optional(),
        unleash_duration: z.number().nullable().optional(),
        cooldown_duration: z.number().nullable().optional(),
      })
      .loose(),
);

const FlightControllerSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        scm_speed: z.number().nullable().optional(),
        boost_speed_forward: z.number().nullable().optional(),
        boost_speed_backward: z.number().nullable().optional(),
        max_speed: z.number().nullable().optional(),
        pitch: z.number().nullable().optional(),
        yaw: z.number().nullable().optional(),
        roll: z.number().nullable().optional(),
        pitch_boosted: z.number().int().optional(),
        yaw_boosted: z.number().int().optional(),
        roll_boosted: z.number().int().optional(),
        boost_capacitor: FlightControllerBoostCapacitorSchema.optional(),
        boost_activation: FlightControllerBoostActivationSchema.optional(),
        thruster_decay: FlightControllerThrusterDecaySchema.optional(),
        multiplier: FlightControllerMultiplierSchema.optional(),
        boost_multiplier: FlightControllerBoostMultiplierSchema.optional(),
        precision_mode: FlightControllerPrecisionModeSchema.optional(),
        recall_params: FlightControllerRecallParamsSchema.nullable().optional(),
        collision_detection: FlightControllerCollisionDetectionSchema.nullable().optional(),
        gravlev: FlightControllerGravlevSchema.optional(),
        no_fuel_params: FlightNoFuelParamsSchema.nullable().optional(),
      })
      .loose(),
);

const FlightControllerBoostActivationSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        pre_delay_time: z.number().nullable().optional(),
        ramp_up_time: z.number().nullable().optional(),
        ramp_down_time: z.number().nullable().optional(),
      })
      .loose(),
);

const FlightControllerBoostCapacitorSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        capacity: z.number().nullable().optional(),
        threshold_ratio: z.number().nullable().optional(),
        idle_cost: z.number().nullable().optional(),
        linear_cost: z.number().nullable().optional(),
        angular_cost: z.number().nullable().optional(),
        regen_per_sec: z.number().nullable().optional(),
        regen_delay: z.number().nullable().optional(),
        regen_time: z.number().nullable().optional(),
      })
      .loose(),
);

const FlightControllerBoostMultiplierSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        accel_x: FlightControllerSignedAxisMultiplierSchema.optional(),
        accel_y: FlightControllerSignedAxisMultiplierSchema.optional(),
        accel_z: FlightControllerSignedAxisMultiplierSchema.optional(),
        pitch: z.number().nullable().optional(),
        yaw: z.number().nullable().optional(),
        roll: z.number().nullable().optional(),
        pitch_accel: z.number().nullable().optional(),
        yaw_accel: z.number().nullable().optional(),
        roll_accel: z.number().nullable().optional(),
      })
      .loose(),
);

const FlightControllerCollisionDetectionSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        collision_warn_speed: z.number().nullable().optional(),
        collision_warn_time: z.number().nullable().optional(),
        collision_danger_close_warn_time: z.number().nullable().optional(),
      })
      .loose(),
);

const FlightControllerGravlevSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        max_speed: z.number().nullable().optional(),
        turn_friction: z.number().nullable().optional(),
        air_controller_multiplier: z.number().nullable().optional(),
        anti_fall_multiplier: z.number().nullable().optional(),
        lateral_strafe_multiplier: z.number().nullable().optional(),
      })
      .loose(),
);

const FlightControllerMultiplierSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        torque_imbalance: z.number().nullable().optional(),
        lift: z.number().nullable().optional(),
        drag: z.number().nullable().optional(),
        scm_max_drag: z.number().nullable().optional(),
        precision_landing: z.number().nullable().optional(),
      })
      .loose(),
);

const FlightControllerPrecisionModeSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        max_speed_full_proximity_assist: z.number().nullable().optional(),
        max_speed_zero_proximity_assist: z.number().nullable().optional(),
        min_distance: z.number().nullable().optional(),
        max_distance: z.number().nullable().optional(),
      })
      .loose(),
);

const FlightControllerRecallParamsSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        hover_height_at_destination: z.number().nullable().optional(),
        forward_offset: z.number().nullable().optional(),
        obstruction_detection_range: z.number().nullable().optional(),
        default_platform_detection_range: z.number().nullable().optional(),
        minimum_recall_distance: z.number().nullable().optional(),
        braking_distance_offset: z.number().nullable().optional(),
      })
      .loose(),
);

const FlightControllerSignedAxisMultiplierSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        positive: z.number().nullable().optional(),
        negative: z.number().nullable().optional(),
      })
      .loose(),
);

const FlightControllerThrusterDecaySchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        linear_accel: z.number().nullable().optional(),
        angular_accel: z.number().nullable().optional(),
      })
      .loose(),
);

const FlightNoFuelParamsSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        linear_acceleration_modifier: z.number().nullable().optional(),
        angular_acceleration_modifier: z.number().nullable().optional(),
        angular_velocity_modifier: z.number().nullable().optional(),
        legacy_max_speed: z.number().nullable().optional(),
      })
      .loose(),
);

const FoodSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        nutrition: FoodNutritionSchema.optional(),
        buffs: FoodEffectDurationsSchema.optional(),
        debuffs: FoodEffectDurationsSchema.optional(),
        container: FoodContainerSchema.optional(),
        consumption: FoodConsumptionSchema.optional(),
        nutritional_density_rating: z.string().nullable().optional(),
        hydration_efficacy_index: z.string().nullable().optional(),
        container_type: z.string().nullable().optional(),
        one_shot_consume: z.boolean().or(z.number()).nullable().optional(),
        can_be_reclosed: z.boolean().or(z.number()).nullable().optional(),
        discard_when_consumed: z.boolean().or(z.number()).nullable().optional(),
        effects: z.array(z.string()).nullable().optional(),
        resource_effects: z.array(FoodResourceEffectsSchema).nullable().optional(),
        gas_effects: z.array(FoodGasEffectsSchema).nullable().optional(),
      })
      .loose(),
);

const FoodConsumptionSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        volume: z.number().nullable().optional(),
        one_shot_consume: z.boolean().or(z.number()).nullable().optional(),
      })
      .loose(),
);

const FoodContainerSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        type: z.string().nullable().optional(),
        closed: z.boolean().or(z.number()).nullable().optional(),
        can_be_reclosed: z.boolean().or(z.number()).nullable().optional(),
        discard_when_consumed: z.boolean().or(z.number()).nullable().optional(),
      })
      .loose(),
);

const FoodEffectDurationsSchema = z
  .lazy(() => z.record(z.string(), z.number()))
  .or(z.array(z.any()));

const FoodGasEffectsSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        gas: z.string().nullable().optional(),
        mass: z.number().nullable().optional(),
      })
      .loose(),
);

const FoodNutritionSchema = z
  .lazy((): z.ZodType => z.record(z.string(), z.number()))
  .or(z.array(z.any()));

const FoodResourceEffectsSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        consumable_resource_type: z.string().nullable().optional(),
        per_micro_scu: z.number().nullable().optional(),
        total: z.number().nullable().optional(),
      })
      .loose(),
);

const FuelIntakeSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        fuel_push_rate: z.number().nullable().optional(),
        minimum_rate: z.number().nullable().optional(),
      })
      .loose(),
);

const FuelTankSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        fill_rate: z.number().nullable().optional(),
        drain_rate: z.number().nullable().optional(),
        capacity: z.number().nullable().optional(),
        discharge_rate: z.number().nullable().optional(),
      })
      .loose(),
);

const GamePortItemSchema = z.lazy(
  (): z.ZodType =>
    z.intersection(
      ItemRelatedItemsSchema,
      z
        .object({
          uuid: z.string().optional(),
          name: z.string().optional(),
          class_name: z.string().optional(),
          type: z.string().nullable().optional(),
          type_label: z.string().nullable().optional(),
          sub_type: z.string().nullable().optional(),
          sub_type_label: z.string().nullable().optional(),
          classification: z.string().nullable().optional(),
          classification_label: z.string().nullable().optional(),
          is_base_variant: z.boolean().optional(),
          variant_name: z.string().nullable().optional(),
          link: z.string().optional(),
          web_url: z.string().nullable().optional(),
          size: z.number().int().nullable().optional(),
          mass: z.number().nullable().optional(),
          grade: z.string().or(z.number()).nullable().optional(),
          class: z.string().nullable().optional(),
          manufacturer: ManufacturerLinkSchema.nullable().optional(),
          resource_network: ResourceNetworkSchema.nullable().optional(),
          emission: ItemEmissionSchema.nullable().optional(),
          version: z.string().optional(),
        })
        .loose(),
    ),
);

const GrenadeSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        damage_type: z.string().nullable().optional(),
        damage: z.number().nullable().optional(),
        aoe: GrenadeAoeSchema.optional(),
        area_of_effect: z.number().nullable().optional(),
      })
      .loose(),
);

const GrenadeAoeSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        min: z.number().nullable().optional(),
        max: z.number().nullable().optional(),
        minimum: z.number().nullable().optional(),
        maximum: z.number().nullable().optional(),
      })
      .loose(),
);

const HackingChipSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        max_charges: z.number().int().nullable().optional(),
        duration_multiplier: z.number().nullable().optional(),
        error_chance: z.number().nullable().optional(),
        access_tag: z.string().nullable().optional(),
      })
      .loose(),
);

const ItemBlueprintLinkSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        uuid: z.string().uuid().optional(),
        name: z.string().optional(),
        link: z.url().optional(),
      })
      .loose(),
);

const ItemDescriptionDataSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        name: z.string().optional(),
        value: z.string().optional(),
        type: z.string().optional(),
      })
      .loose(),
);

const ItemDimensionSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        width: z.number().nullable().optional(),
        height: z.number().nullable().optional(),
        length: z.number().nullable().optional(),
        volume: z.number().nullable().optional(),
        volume_converted: z.number().nullable().optional(),
        volume_converted_unit: z.string().nullable().optional(),
        true_dimension: z
          .object({
            width: z.number().nullable().optional(),
            height: z.number().nullable().optional(),
            length: z.number().nullable().optional(),
          })
          .loose()
          .nullable()
          .optional(),
        dimensions: ItemDimensionBlockSchema.nullable().optional(),
        cargo_dimension: ItemDimensionBlockSchema.nullable().optional(),
        ui_dimension: ItemDimensionBlockSchema.nullable().optional(),
      })
      .loose(),
);

const ItemDimensionBlockSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        width: z.number().optional(),
        height: z.number().optional(),
        length: z.number().optional(),
      })
      .loose(),
);

const ItemDistortionSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        decay_rate: z.number().nullable().optional(),
        decay_delay: z.number().nullable().optional(),
        max: z.number().nullable().optional(),
        maximum: z.number().nullable().optional(),
        overload_ratio: z.number().nullable().optional(),
        warning_ratio: z.number().nullable().optional(),
        recovery_ratio: z.number().nullable().optional(),
        recovery_time: z.number().nullable().optional(),
        power_ratio_at_max_distortion: z.number().nullable().optional(),
        power_change_only_at_max_distortion: z.number().int().nullable().optional(),
        shutdown_time: z.number().nullable().optional(),
      })
      .loose(),
);

const ItemDurabilitySchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        health: z.number().nullable().optional(),
        lifetime: z.number().nullable().optional(),
        max_lifetime: z.number().nullable().optional(),
        repairable: z.boolean().optional(),
        salvageable: z.boolean().optional(),
        resistance: z
          .object({
            physical: z.number().nullable().optional(),
            energy: z.number().nullable().optional(),
            distortion: z.number().nullable().optional(),
            thermal: z.number().nullable().optional(),
            biochemical: z.number().nullable().optional(),
            stun: z.number().nullable().optional(),
          })
          .loose()
          .nullable()
          .optional(),
      })
      .loose(),
);

const ItemEmissionSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        ir: z.number().nullable().optional(),
        em_min: z.number().nullable().optional(),
        em_max: z.number().nullable().optional(),
        em_decay: z.number().nullable().optional(),
        em_per_segment: z.number().nullable().optional(),
      })
      .loose(),
);

const ItemHeatConnectionSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        temperature_to_ir: z.number().nullable().optional(),
        ir_temperature_threshold: z.number().nullable().optional(),
        overpower_heat: z.number().nullable().optional(),
        overclock_threshold_min: z.number().nullable().optional(),
        overclock_threshold_max: z.number().nullable().optional(),
        thermal_energy_base: z.number().nullable().optional(),
        thermal_energy_draw: z.number().nullable().optional(),
        thermal_conductivity: z.number().nullable().optional(),
        specific_heat_capacity: z.number().nullable().optional(),
        mass: z.number().nullable().optional(),
        surface_area: z.number().nullable().optional(),
        start_cooling_temperature: z.number().nullable().optional(),
        max_cooling_rate: z.number().nullable().optional(),
        max_temperature: z.number().nullable().optional(),
        min_temperature: z.number().nullable().optional(),
        overheat_temperature: z.number().nullable().optional(),
        recovery_temperature: z.number().nullable().optional(),
        misfire_min_temperature: z.number().nullable().optional(),
        misfire_max_temperature: z.number().nullable().optional(),
        ir_emission: z.number().nullable().optional(),
      })
      .loose(),
);

const ItemInventorySchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        uuid: z.string().nullable().optional(),
        width: z.number().nullable().optional(),
        height: z.number().nullable().optional(),
        length: z.number().nullable().optional(),
        volume: z.number().nullable().optional(),
        scu: z.number().nullable().optional(),
        scu_converted: z.number().nullable().optional(),
        unit: z.string().nullable().optional(),
        micro_scu: z.number().nullable().optional(),
        open: z.boolean().or(z.number()).nullable().optional(),
        external: z.boolean().or(z.number()).nullable().optional(),
        closed: z.boolean().or(z.number()).nullable().optional(),
        min_size: z
          .object({
            x: z.number().nullable().optional(),
            y: z.number().nullable().optional(),
            z: z.number().nullable().optional(),
          })
          .loose()
          .nullable()
          .optional(),
        max_size: z
          .object({
            x: z.number().nullable().optional(),
            y: z.number().nullable().optional(),
            z: z.number().nullable().optional(),
          })
          .loose()
          .nullable()
          .optional(),
        min_scu_box: z.number().nullable().optional(),
        max_scu_box: z.number().nullable().optional(),
      })
      .loose(),
);

const ItemLinkSchema = z.lazy(
  (): z.ZodType =>
    z.intersection(
      z
        .object({
          uuid: z.string().optional(),
          name: z.string().optional(),
          class_name: z.string().optional(),
          type: z.string().optional(),
          type_label: z.string().nullable().optional(),
          sub_type: z.string().nullable().optional(),
          sub_type_label: z.string().nullable().optional(),
          classification: z.string().nullable().optional(),
          classification_label: z.string().nullable().optional(),
          is_base_variant: z.boolean().optional(),
          variant_name: z.string().nullable().optional(),
          manufacturer: ManufacturerLinkSchema.optional(),
          link: z.string().optional(),
          web_url: z.string().nullable().optional(),
          size: z.number().int().nullable().optional(),
          base_variant: z.string().nullable().optional(),
          variants: z.array(ItemLinkSchema).nullable().optional(),
        })
        .loose(),
      MetadataSchema,
    ),
);

const ItemPortSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        name: z.string().optional(),
        display_name: z.string().nullable().optional(),
        position: z.string().nullable().optional(),
        size: z.number().int().nullable().optional(),
        sizes: z
          .object({
            min: z.number().int().nullable().optional(),
            max: z.number().int().nullable().optional(),
          })
          .loose()
          .optional(),
        compatible_types: z.array(ItemPortTypeSchema).nullable().optional(),
        types: z.array(z.string()).nullable().optional(),
        tags: z.array(z.string()).nullable().optional(),
        required_tags: z.array(z.string()).nullable().optional(),
        flags: z.array(z.string()).nullable().optional(),
        editable: z.boolean().or(z.number()).nullable().optional(),
        uneditable: z.boolean().or(z.number()).nullable().optional(),
        equipped_item_uuid: z.string().nullable().optional(),
        type: z.string().nullable().optional(),
        sub_type: z.string().nullable().optional(),
        port_tags: z.array(z.string()).nullable().optional(),
        ports: z.array(ItemPortSchema).nullable().optional(),
        equipped_item: GamePortItemSchema.nullable().optional(),
      })
      .loose(),
);

const ItemPortTypeSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        type: z.string().nullable().optional(),
        sub_types: z.array(z.string()).nullable().optional(),
      })
      .loose(),
);

const ItemPowerConnectionSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        power_base: z.number().nullable().optional(),
        power_draw: z.number().nullable().optional(),
        throttleable: z.boolean().or(z.number()).nullable().optional(),
        overclockable: z.boolean().or(z.number()).nullable().optional(),
        overclock_threshold_min: z.number().nullable().optional(),
        overclock_threshold_max: z.number().nullable().optional(),
        overclock_performance: z.number().nullable().optional(),
        overpower_performance: z.number().nullable().optional(),
        power_to_em: z.number().nullable().optional(),
        decay_rate_em: z.number().nullable().optional(),
        em_min: z.number().nullable().optional(),
        em_max: z.number().nullable().optional(),
      })
      .loose(),
);

const ItemRelatedItemsSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        set_name: z.string().nullable().optional(),
        base_item: ItemRelatedLinkSchema.nullable().optional(),
        variant_items: z.array(ItemRelatedLinkSchema).nullable().optional(),
        by_size: z.array(ItemRelatedLinkSchema).optional(),
        by_grade: z.array(ItemRelatedLinkSchema).optional(),
        by_color: z.array(ItemRelatedLinkSchema).optional(),
        set_items: z.array(ItemRelatedLinkExtSchema).nullable().optional(),
      })
      .loose(),
);

const ItemRelatedLinkSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        uuid: z.string().optional(),
        name: z.string().optional(),
        class_name: z.string().nullable().optional(),
        type: z.string().nullable().optional(),
        type_label: z.string().nullable().optional(),
        sub_type: z.string().nullable().optional(),
        sub_type_label: z.string().nullable().optional(),
        classification: z.string().nullable().optional(),
        classification_label: z.string().nullable().optional(),
        is_base_variant: z.boolean().optional(),
        variant_name: z.string().nullable().optional(),
        manufacturer: z
          .object({
            code: z.string().nullable().optional(),
            name: z.string().nullable().optional(),
            link: z.string().optional(),
          })
          .loose()
          .nullable()
          .optional(),
        version: z.string().nullable().optional(),
        link: z.string().optional(),
        web_url: z.string().optional(),
        size: z.number().int().nullable().optional(),
        grade: z.number().int().nullable().optional(),
        grade_label: z.string().nullable().optional(),
        class: z.string().nullable().optional(),
      })
      .loose(),
);

const ItemRelatedLinkExtSchema = z.lazy((): z.ZodType => ItemRelatedLinkSchema);

const ItemTemperatureSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        unit: z.string().nullable().optional(),
        cooling_threshold: z.number().nullable().optional(),
        ir_threshold: z.number().nullable().optional(),
        overheat_threshold: z.number().nullable().optional(),
        overheat_temperature: z.number().nullable().optional(),
        max_temperature: z.number().nullable().optional(),
        recovery_temperature: z.number().nullable().optional(),
      })
      .loose(),
);

const JumpDriveSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        alignment_rate: z.number().nullable().optional(),
        alignment_decay_rate: z.number().nullable().optional(),
        tuning_rate: z.number().nullable().optional(),
        tuning_decay_rate: z.number().nullable().optional(),
        fuel_usage_efficiency_multiplier: z.number().nullable().optional(),
      })
      .loose(),
);

const ManufacturerLinkSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        name: z.string().optional(),
        code: z.string().optional(),
        uuid: z.string().optional(),
        link: z.string().optional(),
      })
      .loose(),
);

const MedicineSchema = z.lazy(
  (): z.ZodType =>
    z.intersection(
      FoodSchema,
      z
        .object({
          nutrition: z.record(z.string(), z.number()).or(z.array(z.any())).optional(),
          debuffs: z.record(z.string(), z.number()).or(z.array(z.any())).optional(),
          container: z
            .object({
              type: z.string().nullable().optional(),
              closed: z.boolean().or(z.number()).nullable().optional(),
              can_be_reclosed: z.boolean().or(z.number()).nullable().optional(),
              discard_when_consumed: z.boolean().or(z.number()).nullable().optional(),
            })
            .loose()
            .optional(),
          consumption: z
            .object({
              volume: z.number().nullable().optional(),
              one_shot_consume: z.boolean().or(z.number()).nullable().optional(),
            })
            .loose()
            .optional(),
          combat_buffs: z.record(z.string(), z.boolean()).or(z.array(z.any())).optional(),
          impact_resistances: z.record(z.string(), z.boolean()).or(z.array(z.any())).optional(),
          resource_effects: z.array(FoodResourceEffectsSchema).nullable().optional(),
          gas_effects: z.array(FoodGasEffectsSchema).nullable().optional(),
        })
        .loose(),
    ),
);

const MeleeWeaponSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        can_be_used_for_take_down: z.boolean().or(z.number()).nullable().optional(),
        can_block: z.boolean().or(z.number()).nullable().optional(),
        can_be_used_in_prone: z.boolean().or(z.number()).nullable().optional(),
        can_dodge: z.boolean().or(z.number()).nullable().optional(),
        stance_transition_melee_delay: z.number().nullable().optional(),
        melee_combat_config: z.string().nullable().optional(),
        attack_modes: z.array(MeleeWeaponAttackModeSchema).nullable().optional(),
      })
      .loose(),
);

const MeleeWeaponAttackDamagesSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        physical: z.number().nullable().optional(),
        energy: z.number().nullable().optional(),
        distortion: z.number().nullable().optional(),
        thermal: z.number().nullable().optional(),
        biochemical: z.number().nullable().optional(),
        stun: z.number().nullable().optional(),
      })
      .loose(),
);

const MeleeWeaponAttackModeSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        category: z.string().nullable().optional(),
        damage: z.number().nullable().optional(),
        stun_recovery_modifier: z.number().nullable().optional(),
        block_stun_reduction_modifier: z.number().nullable().optional(),
        block_stun_stamina_modifier: z.number().nullable().optional(),
        attack_impulse: z.number().nullable().optional(),
        ignore_body_part_impulse_scale: z.boolean().or(z.number()).nullable().optional(),
        force_knockdown: z.string().nullable().optional(),
        damages: MeleeWeaponAttackDamagesSchema.optional(),
      })
      .loose(),
);

const MetadataSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        updated_at: z.string().datetime({ offset: true }).optional(),
        version: z.string().optional(),
        deprecated_fields: z.record(z.string(), z.string()).optional(),
        resource: CanonicalResourceMetaSchema.optional(),
      })
      .loose(),
);

const MiningLaserSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        laser_power: MiningLaserPowerBandSchema.optional(),
        modifiers: z.array(MiningLaserModifierSchema).optional(),
        module_slots: z.number().int().nullable().optional(),
        throttle_lerp_speed: z.number().nullable().optional(),
        throttle_minimum: z.number().nullable().optional(),
        power_transfer: z.number().nullable().optional(),
        mining_laser_power: z.string().nullable().optional(),
        modifier_map: z.record(z.string(), z.number()).or(z.array(z.any())).optional(),
        extraction_laser_power: z.string().nullable().optional(),
        optimal_range: z.number().nullable().optional(),
        maximum_range: z.number().nullable().optional(),
        extraction_throughput: z.number().nullable().optional(),
        collection_point_radius: z.number().nullable().optional(),
      })
      .loose(),
);

const MiningLaserModifierSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        name: z.string().optional(),
        display_name: z.string().optional(),
        value: z.number().optional(),
      })
      .loose(),
);

const MiningLaserPowerBandSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        min: z.number().nullable().optional(),
        max: z.number().nullable().optional(),
        minimum: z.number().nullable().optional(),
        maximum: z.number().nullable().optional(),
      })
      .loose(),
);

const MiningModifierSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        type: z.string().nullable().optional(),
        item_type: z.enum(["Gadget", "Module"]).nullable().optional(),
        charges: z.number().int().nullable().optional(),
        duration: z.number().nullable().optional(),
        power_modifier: z.union([z.number(), z.string()]).nullable().optional(),
        modifier_map: MiningModifierMapSchema.optional(),
      })
      .loose(),
);

const MiningModifierMapSchema = z.lazy(
  (): z.ZodType => z.record(z.string(), MiningModifierValueSchema).or(z.array(z.any())),
);

const MiningModifierValueSchema = z.lazy((): z.ZodType => z.union([z.number(), z.string()]));

const MiningModuleSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        type: z.string().nullable().optional(),
        module_type: z.string().nullable().optional(),
        usage: z
          .object({
            charges: z.number().int().nullable().optional(),
            lifetime_seconds: z.number().nullable().optional(),
            uses: z.number().int().nullable().optional(),
            duration_seconds: z.number().nullable().optional(),
          })
          .loose()
          .nullable()
          .optional(),
        charges: z.number().int().nullable().optional(),
        lifetime_seconds: z.number().nullable().optional(),
        uses: z.number().int().or(z.string()).nullable().optional(),
        duration_seconds: z.number().nullable().optional(),
        modifiers: z
          .object({
            mining_laser_power_percent: z.number().nullable().optional(),
            extraction_laser_power_percent: z.number().nullable().optional(),
            optimal_charge_window_percent: z.number().nullable().optional(),
            optimal_charge_rate_percent: z.number().nullable().optional(),
            all_charge_rates_percent: z.number().nullable().optional(),
            inert_material_modifier_percent: z.number().nullable().optional(),
            resistance_percent: z.number().nullable().optional(),
            instability_percent: z.number().nullable().optional(),
            shatter_damage_percent: z.number().nullable().optional(),
            overcharge_rate_percent: z.number().nullable().optional(),
            cluster_factor: z.number().nullable().optional(),
            damage_multiplier: z.number().nullable().optional(),
          })
          .loose()
          .or(z.array(z.any()))
          .nullable()
          .optional(),
      })
      .loose(),
);

const MissileSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        cluster_size: z.number().nullable().optional(),
        signal_type: z.string().nullable().optional(),
        tracking_signal_min: z.number().nullable().optional(),
        lock_time: z.number().nullable().optional(),
        lock_range_max: z.number().nullable().optional(),
        lock_range_min: z.number().nullable().optional(),
        lock_angle: z.number().nullable().optional(),
        speed: z.number().nullable().optional(),
        fuel_tank_size: z.number().nullable().optional(),
        explosion_radius_min: z.number().nullable().optional(),
        explosion_radius_max: z.number().nullable().optional(),
        flight: MissileFlightSchema.optional(),
        target_lock: MissileTargetLockSchema.optional(),
        explosion: MissileExplosionSchema.optional(),
        delays: MissileDelaysSchema.optional(),
        damage_total: z.number().nullable().optional(),
        damages: z.array(WeaponDamageSchema).nullable().optional(),
        damage_map: MissileDamageMapSchema.nullable().optional(),
      })
      .loose(),
);

const MissileDamageMapSchema = z.lazy((): z.ZodType => z.record(z.string(), z.number()));

const MissileDelaysSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        arm_time: z.number().nullable().optional(),
        ignite_time: z.number().nullable().optional(),
        collision_delay_time: z.number().nullable().optional(),
        lock_time: z.number().nullable().optional(),
      })
      .loose(),
);

const MissileExplosionSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        is_cluster: z.boolean().or(z.number()).nullable().optional(),
        cluster_size: z.number().nullable().optional(),
        requires_launcher: z.boolean().or(z.number()).nullable().optional(),
        allow_dumb_firing: z.boolean().or(z.number()).nullable().optional(),
        radius_min: z.number().nullable().optional(),
        radius_max: z.number().nullable().optional(),
        safety_distance: z.number().nullable().optional(),
        proximity: z.number().nullable().optional(),
      })
      .loose(),
);

const MissileFlightSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        enable_lifetime: z.boolean().or(z.number()).nullable().optional(),
        max_lifetime: z.number().nullable().optional(),
        range: z.number().nullable().optional(),
        speed: z.number().nullable().optional(),
        boost_speed: z.number().nullable().optional(),
        intercept_speed: z.number().nullable().optional(),
        terminal_speed: z.number().nullable().optional(),
        boost_phase_duration: z.number().nullable().optional(),
        terminal_phase_engagement_time: z.number().nullable().optional(),
        terminal_phase_engagement_angle: z.number().nullable().optional(),
        fuel_tank_size: z.number().nullable().optional(),
      })
      .loose(),
);

const MissileRackSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        missile_count: z.number().int().nullable().optional(),
        missile_size: z.number().int().nullable().optional(),
      })
      .loose(),
);

const MissileTargetLockSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        signal_resilience_min: z.number().nullable().optional(),
        signal_resilience_max: z.number().nullable().optional(),
        range_max: z.number().nullable().optional(),
        range_min: z.number().nullable().optional(),
        angle: z.number().nullable().optional(),
        signal_amplifier: z.number().nullable().optional(),
        increase_rate: z.number().nullable().optional(),
        allow_dumb_firing: z.boolean().or(z.number()).nullable().optional(),
      })
      .loose(),
);

const PersonalWeaponSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        class: z.string().nullable().optional(),
        type: z.string().nullable().optional(),
        magazine_type: z.string().nullable().optional(),
        magazine_size: z.number().int().nullable().optional(),
        effective_range: z.number().nullable().optional(),
        capacity: z.number().int().nullable().optional(),
        range: z.number().nullable().optional(),
        damage_per_shot: z.number().nullable().optional(),
        pellets_per_shot: z.number().int().nullable().optional(),
        rof: z.number().nullable().optional(),
        rpm: z.number().nullable().optional(),
        damages: z.array(WeaponDamageEntrySchema).nullable().optional(),
        modes: z.array(PersonalWeaponModeSchema).nullable().optional(),
        fire_mode: z.string().nullable().optional(),
        damage: PersonalWeaponDamageSchema.optional(),
        spread: PersonalWeaponSpreadSchema.nullable().optional(),
        ads_spread: PersonalWeaponSpreadSchema.nullable().optional(),
        charge: PersonalWeaponChargeSchema.nullable().optional(),
        charge_modifier: PersonalWeaponChargeModifierSchema.nullable().optional(),
        ammunition: z.record(z.string(), z.unknown()).nullable().optional(),
      })
      .loose(),
);

const PersonalWeaponChargeSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        time: z.number().nullable().optional(),
        overcharge_time: z.number().nullable().optional(),
        overcharged_time: z.number().nullable().optional(),
        cooldown_time: z.number().nullable().optional(),
        auto_fire: z.boolean().or(z.number()).nullable().optional(),
        require_full_charge: z.boolean().or(z.number()).nullable().optional(),
        auto_charge: z.boolean().or(z.number()).nullable().optional(),
        interpolate_bonus: z.boolean().or(z.number()).nullable().optional(),
      })
      .loose(),
);

const PersonalWeaponChargeModifierSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        damage: z.number().nullable().optional(),
        fire_rate: z.number().nullable().optional(),
        ammo_speed: z.number().nullable().optional(),
        fire_rate_override: z.number().nullable().optional(),
        pellets_override: z.number().int().nullable().optional(),
        burst_shots_override: z.number().int().nullable().optional(),
        heat_multiplier: z.number().nullable().optional(),
      })
      .loose(),
);

const PersonalWeaponDamageSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        dps_total: z.number().nullable().optional(),
        alpha_total: z.number().nullable().optional(),
        max: z.number().nullable().optional(),
        maximum: z.number().nullable().optional(),
        dps: PersonalWeaponDamageVectorSchema.nullable().optional(),
        alpha: PersonalWeaponDamageVectorSchema.nullable().optional(),
      })
      .loose(),
);

const PersonalWeaponDamageVectorSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        physical: z.number().nullable().optional(),
        energy: z.number().nullable().optional(),
        distortion: z.number().nullable().optional(),
        thermal: z.number().nullable().optional(),
        biochemical: z.number().nullable().optional(),
        stun: z.number().nullable().optional(),
      })
      .loose(),
);

const PersonalWeaponModeSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        mode: z.string().nullable().optional(),
        localised: z.string().nullable().optional(),
        type: z.string().nullable().optional(),
        rpm: z.number().nullable().optional(),
        ammo_per_shot: z.number().int().nullable().optional(),
        pellets_per_shot: z.number().int().nullable().optional(),
        damage_per_second: z.number().nullable().optional(),
        heat_per_shot: z.number().nullable().optional(),
        wear_per_shot: z.number().nullable().optional(),
        heat_per_second: z.number().nullable().optional(),
        wear_per_second: z.number().nullable().optional(),
        fire_during_spin_up: z.boolean().or(z.number()).nullable().optional(),
        shot_count: z.number().int().nullable().optional(),
        cooldown_time: z.number().nullable().optional(),
        sequence_mode: z.string().nullable().optional(),
        charge_up_time: z.number().nullable().optional(),
        charge_down_time: z.number().nullable().optional(),
        full_damage_range: z.number().nullable().optional(),
        zero_damage_range: z.number().nullable().optional(),
        hit_type: z.string().nullable().optional(),
        hit_radius: z.number().nullable().optional(),
        min_energy_draw: z.number().nullable().optional(),
        max_energy_draw: z.number().nullable().optional(),
        healing_mode: z.string().nullable().optional(),
        healing_per_second: z.number().nullable().optional(),
        ammo_per_mscu: z.number().nullable().optional(),
        medical_ammo_type: z.string().nullable().optional(),
        external_healing: z.number().or(z.string()).nullable().optional(),
        toggle: z.boolean().or(z.number()).nullable().optional(),
        max_distance: z.number().nullable().optional(),
        max_sensor_distance: z.number().nullable().optional(),
        auto_dosage_modifier: z.number().nullable().optional(),
        healing_break_time: z.number().nullable().optional(),
        max_dose_for_auto_adjustment: z.number().nullable().optional(),
        battery_drain_per_second: z.number().nullable().optional(),
        material_efficiency: z.number().nullable().optional(),
        max_health_repair_rate: z.number().nullable().optional(),
        max_damage_map_repair_rate: z.number().nullable().optional(),
        health_to_ammo_ratio: z.number().nullable().optional(),
        ramp_up_time: z.number().nullable().optional(),
        ramp_down_time: z.number().nullable().optional(),
        max_vehicle_damage_ratio: z.number().nullable().optional(),
        repaired_material_ratio: z.number().nullable().optional(),
        salvage_can_fire_on_full: z.boolean().or(z.number()).nullable().optional(),
        damage_threshold: z.number().nullable().optional(),
        minimum_distance: z.number().nullable().optional(),
        maximum_distance: z.number().nullable().optional(),
        beam_radius: z.number().nullable().optional(),
        collection_rate: z.number().nullable().optional(),
        energy_draw: z.number().nullable().optional(),
        mining_extractor_tag: z.string().nullable().optional(),
        toggle_mode: z.boolean().or(z.number()).or(z.string()).nullable().optional(),
      })
      .loose(),
);

const PersonalWeaponSpreadSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        min: z.number().nullable().optional(),
        max: z.number().nullable().optional(),
        minimum: z.number().nullable().optional(),
        maximum: z.number().nullable().optional(),
        first_attack: z.number().nullable().optional(),
        per_attack: z.number().nullable().optional(),
        decay: z.number().nullable().optional(),
      })
      .loose(),
);

const PowerPlantSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        power_output: z.number().nullable().optional(),
        power_segment_generation: z.number().nullable().optional(),
      })
      .loose(),
);

const QuantumDriveSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        quantum_fuel_requirement: z.number().nullable().optional(),
        fuel_rate: z.number().nullable().optional(),
        jump_range: z.number().nullable().optional(),
        jump_range_formatted: z.string().nullable().optional(),
        disconnect_range: z.number().nullable().optional(),
        disconnect_range_formatted: z.string().nullable().optional(),
        thermal_energy_draw: QuantumDriveThermalEnergyDrawSchema.optional(),
        standard_jump: QuantumDriveJumpProfileSchema.optional(),
        spline_jump: QuantumDriveJumpProfileSchema.optional(),
        modes: z.array(QuantumDriveJumpProfileSchema).optional(),
        fuel_consumption_scu_per_gm: z.number().nullable().optional(),
        fuel_efficiency: z.number().nullable().optional(),
        travel_time_10gm: QuantumDriveTravelTime10gmSchema.optional(),
      })
      .loose(),
);

const QuantumDriveJumpProfileSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        drive_speed: z.number().nullable().optional(),
        cooldown_time: z.number().nullable().optional(),
        stage_one_accel_rate: z.number().nullable().optional(),
        stage_two_accel_rate: z.number().nullable().optional(),
        engage_speed: z.number().nullable().optional(),
        interdiction_effect_time: z.number().nullable().optional(),
        calibration_rate: z.number().nullable().optional(),
        min_calibration_requirement: z.number().nullable().optional(),
        max_calibration_requirement: z.number().nullable().optional(),
        calibration_process_angle_limit: z.number().nullable().optional(),
        calibration_warning_angle_limit: z.number().nullable().optional(),
        calibration_delay_in_seconds: z.number().nullable().optional(),
        spool_up_time: z.number().nullable().optional(),
        drive_speed_formatted: z.string().nullable().optional(),
        stage_one_accel_rate_formatted: z.string().nullable().optional(),
        stage_two_accel_rate_formatted: z.string().nullable().optional(),
        engage_speed_formatted: z.string().nullable().optional(),
      })
      .loose(),
);

const QuantumDriveThermalEnergyDrawSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        pre_ramp_up: z.number().nullable().optional(),
        ramp_up: z.number().nullable().optional(),
        in_flight: z.number().nullable().optional(),
        ramp_down: z.number().nullable().optional(),
        post_ramp_down: z.number().nullable().optional(),
      })
      .loose(),
);

const QuantumDriveTravelTime10gmSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        seconds: z.number().nullable().optional(),
        formatted: z.string().nullable().optional(),
      })
      .loose(),
);

const QuantumInterdictionGeneratorSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        power_fractions: QuantumInterdictionGeneratorPowerFractionsSchema.nullable().optional(),
        jamming: QuantumInterdictionGeneratorJammingSchema.nullable().optional(),
        pulse: QuantumInterdictionGeneratorPulseSchema.nullable().optional(),
        interdiction_range: z.number().nullable().optional(),
        jammer_range: z.number().nullable().optional(),
        charge_duration: z.number().nullable().optional(),
        activation_duration: z.number().nullable().optional(),
        discharge_duration: z.number().nullable().optional(),
        cooldown_duration: z.number().nullable().optional(),
        disperse_charge_duration: z.number().nullable().optional(),
      })
      .loose(),
);

const QuantumInterdictionGeneratorJammingSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        range: z.number().nullable().optional(),
        max_power_draw: z.number().nullable().optional(),
        green_zone_check_range: z.number().nullable().optional(),
      })
      .loose(),
);

const QuantumInterdictionGeneratorPowerFractionsSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        base: z.number().nullable().optional(),
        pulse: z.number().nullable().optional(),
        jammer: z.number().nullable().optional(),
      })
      .loose(),
);

const QuantumInterdictionGeneratorPulseSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        charge_time: z.number().nullable().optional(),
        discharge_time: z.number().nullable().optional(),
        cooldown_time: z.number().nullable().optional(),
        radius: z.number().nullable().optional(),
        decrease_charge_rate_time: z.number().nullable().optional(),
        increase_charge_rate_time: z.number().nullable().optional(),
        activation_phase_duration: z.number().nullable().optional(),
        disperse_charge_time: z.number().nullable().optional(),
        max_power_draw: z.number().nullable().optional(),
        stop_charging_power_fraction: z.number().nullable().optional(),
        max_charge_rate_power_fraction: z.number().nullable().optional(),
        active_power_fraction: z.number().nullable().optional(),
        tethering_power_fraction: z.number().nullable().optional(),
        green_zone_check_range: z.number().nullable().optional(),
      })
      .loose(),
);

const RadarSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        detection_lifetime: z.number().nullable().optional(),
        altitude_ceiling: z.number().nullable().optional(),
        enable_cross_section_occlusion: z.boolean().or(z.number()).nullable().optional(),
        cooldown: z.number().nullable().optional(),
        sensitivity: RadarSensitivityBlockSchema.nullable().optional(),
        ground_vehicle_sensitivity: RadarSensitivityBlockSchema.nullable().optional(),
        piercing: RadarSensitivityBlockSchema.nullable().optional(),
        aim_assist: RadarAimAssistBlockSchema.nullable().optional(),
      })
      .loose(),
);

const RadarAimAssistBlockSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        distance_min_assignment: z.number().nullable().optional(),
        distance_max_assignment: z.number().nullable().optional(),
        outside_range_buffer_distance: z.number().nullable().optional(),
      })
      .loose(),
);

const RadarSensitivityBlockSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        infrared: z.number().nullable().optional(),
        cross_section: z.number().nullable().optional(),
        electromagnetic: z.number().nullable().optional(),
        resource: z.number().nullable().optional(),
        db: z.number().nullable().optional(),
      })
      .loose(),
);

const RadiationResistanceSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        maximum_radiation_capacity: z.number().nullable().optional(),
        radiation_dissipation_rate: z.number().nullable().optional(),
      })
      .loose(),
);

const ResourceContainerSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        mass: z.number().nullable().optional(),
        immutable: z.boolean().or(z.number()).nullable().optional(),
        default_fill_fraction: z.number().nullable().optional(),
        capacity: z
          .object({
            value: z.number().nullable().optional(),
            unit: z.string().nullable().optional(),
            unit_name: z.string().nullable().optional(),
            scu: z.number().nullable().optional(),
          })
          .loose()
          .nullable()
          .optional(),
        inclusive_resources: z.array(z.string()).nullable().optional(),
        default_composition: z.array(ResourceContainerCompositionEntrySchema).nullable().optional(),
      })
      .loose(),
);

const ResourceContainerCommodityLinkSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        uuid: z.string().uuid().optional(),
        name: z.string().optional(),
        slug: z.string().nullable().optional(),
        link: z.string().nullable().optional(),
      })
      .loose(),
);

const ResourceContainerCompositionEntrySchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        entry: z.string().nullable().optional(),
        weight: z.number().nullable().optional(),
        commodity: ResourceContainerCommodityLinkSchema.nullable().optional(),
      })
      .loose(),
);

const ResourceNetworkSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        is_networked: z.boolean().or(z.number()).nullable().optional(),
        is_relay: z.boolean().or(z.number()).nullable().optional(),
        default_priority: z.number().int().nullable().optional(),
        states: z.array(ResourceNetworkStateSchema).nullable().optional(),
        repair: z
          .object({
            max_repair_count: z.number().int().nullable().optional(),
            time_to_repair: z.number().nullable().optional(),
            health_ratio: z.number().nullable().optional(),
          })
          .loose()
          .nullable()
          .optional(),
        usage: z
          .object({
            power: z
              .object({
                min: z.number().nullable().optional(),
                max: z.number().nullable().optional(),
                minimum: z.number().nullable().optional(),
                maximum: z.number().nullable().optional(),
              })
              .loose()
              .nullable()
              .optional(),
            coolant: z
              .object({
                min: z.number().nullable().optional(),
                max: z.number().nullable().optional(),
                minimum: z.number().nullable().optional(),
                maximum: z.number().nullable().optional(),
              })
              .loose()
              .nullable()
              .optional(),
          })
          .loose()
          .nullable()
          .optional(),
        generation: z
          .object({
            coolant: z.number().nullable().optional(),
            power: z.number().nullable().optional(),
          })
          .loose()
          .nullable()
          .optional(),
      })
      .loose(),
);

const ResourceNetworkDeltaSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        type: z.string().nullable().optional(),
        resource: z.string().nullable().optional(),
        rate: z.number().nullable().optional(),
        minimum_fraction: z.number().nullable().optional(),
        generated_resource: z.string().nullable().optional(),
        generated_rate: z.number().nullable().optional(),
        discharge: z.number().nullable().optional(),
        no_over_generation: z.number().nullable().optional(),
        binary_evaluation: z.number().nullable().optional(),
        composition: z
          .array(
            z
              .object({
                container_resource: z.string().nullable().optional(),
                ratio: z.number().nullable().optional(),
              })
              .loose(),
          )
          .nullable()
          .optional(),
      })
      .loose(),
);

const ResourceNetworkStateSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        name: z.string().nullable().optional(),
        signature: z
          .object({
            em: z.number().nullable().optional(),
            ir: z.number().nullable().optional(),
          })
          .loose()
          .nullable()
          .optional(),
        deltas: z.array(ResourceNetworkDeltaSchema).nullable().optional(),
        power_ranges: z
          .array(
            z
              .object({
                start: z.number().nullable().optional(),
                modifier: z.number().nullable().optional(),
                register_range: z.boolean().or(z.number()).nullable().optional(),
              })
              .loose(),
          )
          .nullable()
          .optional(),
      })
      .loose(),
);

const SeatSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        seat_type: z.string().nullable().optional(),
        yaw: SeatAxisSchema.nullable().optional(),
        pitch: SeatAxisSchema.nullable().optional(),
        set_yaw_pitch_limits: z.boolean().or(z.number()).nullable().optional(),
        has_ejection: z.boolean().or(z.number()).nullable().optional(),
        ejection: SeatEjectionSchema.nullable().optional(),
      })
      .loose(),
);

const SeatAxisSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        min: z.number().nullable().optional(),
        max: z.number().nullable().optional(),
        minimum: z.number().nullable().optional(),
        maximum: z.number().nullable().optional(),
      })
      .loose(),
);

const SeatEjectionSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        max_linear_velocity: z.number().nullable().optional(),
        max_linear_acceleration: z.number().nullable().optional(),
        max_angular_velocity: z.number().nullable().optional(),
        max_angular_acceleration: z.number().nullable().optional(),
        ejection_loop_time: z.number().nullable().optional(),
      })
      .loose(),
);

const SelfDestructSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        damage: z.number().nullable().optional(),
        radius: z.number().nullable().optional(),
        min_radius: z.number().nullable().optional(),
        phys_radius: z.number().nullable().optional(),
        min_phys_radius: z.number().nullable().optional(),
        time: z.number().nullable().optional(),
        countdown: z.number().nullable().optional(),
      })
      .loose(),
);

const ShieldSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        max_health: z.number().nullable().optional(),
        regen_rate: z.number().nullable().optional(),
        regen_time: z.number().nullable().optional(),
        decay_ratio: z.number().nullable().optional(),
        reserve_pool: ShieldReservePoolSchema.optional(),
        regen_delay: ShieldRegenDelaySchema.optional(),
        electrical_charge_damage_resistance: z.number().nullable().optional(),
        absorption: ShieldDamageMapSchema.nullable().optional(),
        resistance: ShieldDamageMapSchema.nullable().optional(),
        max_shield_health: z.number().nullable().optional(),
        max_shield_regen: z.number().nullable().optional(),
      })
      .loose(),
);

const ShieldControllerSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        face_type: z.string().nullable().optional(),
        max_reallocation: z.number().nullable().optional(),
        reconfiguration_cooldown: z.number().nullable().optional(),
        max_electrical_charge_damage_rate: z.number().nullable().optional(),
      })
      .loose(),
);

const ShieldDamageMapSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        physical: ShieldDamageRangeSchema.nullable().optional(),
        energy: ShieldDamageRangeSchema.nullable().optional(),
        distortion: ShieldDamageRangeSchema.nullable().optional(),
        thermal: ShieldDamageRangeSchema.nullable().optional(),
        biochemical: ShieldDamageRangeSchema.nullable().optional(),
        stun: ShieldDamageRangeSchema.nullable().optional(),
      })
      .loose(),
);

const ShieldDamageRangeSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        min: z.number().nullable().optional(),
        max: z.number().nullable().optional(),
      })
      .loose(),
);

const ShieldRegenDelaySchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        downed: z.number().nullable().optional(),
        damage: z.number().nullable().optional(),
      })
      .loose(),
);

const ShieldReservePoolSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        regen_rate: z.number().nullable().optional(),
        regen_time: z.number().nullable().optional(),
        initial_health_ratio: z.number().nullable().optional(),
        max_health_ratio: z.number().nullable().optional(),
        regen_rate_ratio: z.number().nullable().optional(),
        drain_rate_ratio: z.number().nullable().optional(),
      })
      .loose(),
);

const StarmapLocationLinkSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        uuid: z.string().uuid().nullable().optional(),
        name: z.string().nullable().optional(),
        slug: z.string().nullable().optional(),
        type_name: z.string().nullable().optional(),
        parent_name: z.string().nullable().optional(),
        star_system_name: z.string().nullable().optional(),
        link: z.string().nullable().optional(),
        web_url: z.string().nullable().optional(),
      })
      .loose(),
);

const SuitArmorSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        slot: z.string().nullable().optional(),
        armor_type: z.string().nullable().optional(),
        type: z.string().nullable().optional(),
        garment_type: z.string().nullable().optional(),
        damage_resistance: SuitArmorDamageResistanceSchema.nullable().optional(),
        damage_resistance_map: SuitArmorDamageResistanceMapSchema.nullable().optional(),
        protected_body_parts: z.array(z.string()).optional(),
        signature: SuitArmorSignatureSchema.nullable().optional(),
        temp_resistance_min: z.number().nullable().optional(),
        temp_resistance_max: z.number().nullable().optional(),
        radiation_resistance: RadiationResistanceSchema.nullable().optional(),
        gforce_resistance: z.number().nullable().optional(),
      })
      .loose(),
);

const SuitArmorDamageResistanceSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        impact: z.number().nullable().optional(),
        physical: SuitArmorTypeResistanceSchema.nullable().optional(),
        energy: SuitArmorTypeResistanceSchema.nullable().optional(),
        distortion: SuitArmorTypeResistanceSchema.nullable().optional(),
        thermal: SuitArmorTypeResistanceSchema.nullable().optional(),
        biochemical: SuitArmorTypeResistanceSchema.nullable().optional(),
        stun: SuitArmorTypeResistanceSchema.nullable().optional(),
      })
      .loose(),
);

const SuitArmorDamageResistanceMapSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        impact: z.number().nullable().optional(),
        impact_change: z.number().nullable().optional(),
        physical: z.number().nullable().optional(),
        physical_change: z.number().nullable().optional(),
        energy: z.number().nullable().optional(),
        energy_change: z.number().nullable().optional(),
        distortion: z.number().nullable().optional(),
        distortion_change: z.number().nullable().optional(),
        thermal: z.number().nullable().optional(),
        thermal_change: z.number().nullable().optional(),
        biochemical: z.number().nullable().optional(),
        biochemical_change: z.number().nullable().optional(),
        stun: z.number().nullable().optional(),
        stun_change: z.number().nullable().optional(),
      })
      .loose(),
);

const SuitArmorSignatureSchema = z
  .lazy(() => z.record(z.string(), z.number()))
  .or(z.array(z.any()));

const SuitArmorTypeResistanceSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        type: z.string().nullable().optional(),
        multiplier: z.number().nullable().optional(),
        threshold: z.number().nullable().optional(),
      })
      .loose(),
);

const TemperatureResistanceSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        min: z.number().nullable().optional(),
        max: z.number().nullable().optional(),
        minimum: z.number().nullable().optional(),
        maximum: z.number().nullable().optional(),
      })
      .loose(),
);

const ThrusterSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        performance: ThrusterPerformanceSchema.nullable().optional(),
        fuel: ThrusterFuelSchema.nullable().optional(),
        role: z.string().nullable().optional(),
        vtol_only: z.boolean().or(z.number()).nullable().optional(),
        backwash: ThrusterBackwashSchema.nullable().optional(),
        handling: ThrusterHandlingSchema.nullable().optional(),
        thrust_capacity: z.number().nullable().optional(),
        min_health_thrust_multiplier: z.number().nullable().optional(),
        fuel_burn_per_10k_newton: z.number().nullable().optional(),
        type: z.string().nullable().optional(),
      })
      .loose(),
);

const ThrusterBackwashSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        enabled: z.boolean().or(z.number()).nullable().optional(),
        automate_size: z.boolean().or(z.number()).nullable().optional(),
        max_speed: z.number().nullable().optional(),
        max_density: z.number().nullable().optional(),
        max_resistance: z.number().nullable().optional(),
        afterburner_multiplier: z.number().nullable().optional(),
      })
      .loose(),
);

const ThrusterFuelSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        burn_rate_per_10k_newton: z.number().nullable().optional(),
      })
      .loose(),
);

const ThrusterHandlingSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        strength_smoothing: z.number().nullable().optional(),
      })
      .loose(),
);

const ThrusterPerformanceSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        thrust_capacity: z.number().nullable().optional(),
        max_supported_atmospheric_efficiency: z.number().nullable().optional(),
        min_health_thrust_multiplier: z.number().nullable().optional(),
      })
      .loose(),
);

const TractorBeamSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        force: TractorBeamForceSchema.nullable().optional(),
        range: TractorBeamRangeSchema.nullable().optional(),
        tether: TractorBeamTetherSchema.nullable().optional(),
        cargo_mode_override: TractorBeamCargoModeOverrideSchema.nullable().optional(),
        towing: TractorBeamTowingSchema.nullable().optional(),
        min_force: z.number().nullable().optional(),
        max_force: z.number().nullable().optional(),
        min_distance: z.number().nullable().optional(),
        max_distance: z.number().nullable().optional(),
        full_strength_distance: z.number().nullable().optional(),
        max_angle: z.number().nullable().optional(),
        max_volume: z.number().nullable().optional(),
        volume_force_coefficient: z.number().nullable().optional(),
        tether_break_time: z.number().nullable().optional(),
        safe_range_value_factor: z.number().nullable().optional(),
      })
      .loose(),
);

const TractorBeamCargoModeOverrideSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        min_force: z.number().nullable().optional(),
        max_force: z.number().nullable().optional(),
        min_acceleration: z.number().nullable().optional(),
        max_acceleration: z.number().nullable().optional(),
        min_speed: z.number().nullable().optional(),
        max_speed: z.number().nullable().optional(),
        acceleration_factor: z.number().nullable().optional(),
        degrees_per_action: z.number().nullable().optional(),
        max_angular_acceleration: z.number().nullable().optional(),
        max_angular_velocity: z.number().nullable().optional(),
        degrees_per_action_scroll_wheel: z.number().nullable().optional(),
        force_fraction_rotation: z.number().nullable().optional(),
        min_distance: z.number().nullable().optional(),
        max_distance: z.number().nullable().optional(),
        full_strength_distance: z.number().nullable().optional(),
      })
      .loose(),
);

const TractorBeamForceSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        min: z.number().nullable().optional(),
        max: z.number().nullable().optional(),
        max_volume: z.number().nullable().optional(),
        volume_force_coefficient: z.number().nullable().optional(),
      })
      .loose(),
);

const TractorBeamRangeSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        min: z.number().nullable().optional(),
        max: z.number().nullable().optional(),
        full_strength_distance: z.number().nullable().optional(),
        max_angle: z.number().nullable().optional(),
        hit_radius: z.number().nullable().optional(),
      })
      .loose(),
);

const TractorBeamTetherSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        tether_break_time: z.number().nullable().optional(),
        safe_range_value_factor: z.number().nullable().optional(),
        allow_scrolling_into_breaking_range: z.boolean().or(z.number()).nullable().optional(),
      })
      .loose(),
);

const TractorBeamTowingSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        force: z.number().nullable().optional(),
        max_acceleration: z.number().nullable().optional(),
        max_distance: z.number().nullable().optional(),
        qt_mass_limit: z.number().nullable().optional(),
      })
      .loose(),
);

const TranslationSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        en: z.string().optional(),
        de: z.string().optional(),
        zh: z.string().optional(),
        fr: z.string().optional(),
      })
      .loose(),
);

const TurretSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        rotation_style: z.string().nullable().optional(),
        mounts: z.number().int().nullable().optional(),
        min_size: z.number().int().nullable().optional(),
        max_size: z.number().int().nullable().optional(),
        yaw_axis: TurretAxisSchema.nullable().optional(),
        pitch_axis: TurretAxisSchema.nullable().optional(),
      })
      .loose(),
);

const TurretAxisSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        slaved_only: z.boolean().or(z.number()).nullable().optional(),
        speed: z.number().nullable().optional(),
        time_to_full_speed: z.number().nullable().optional(),
        acceleration_decay: z.number().nullable().optional(),
        angle_limit_min: z.number().nullable().optional(),
        angle_limit_max: z.number().nullable().optional(),
      })
      .loose(),
);

const UexPriceSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        price_buy: z.number().nullable().optional(),
        price_sell: z.number().nullable().optional(),
        price_rent: z.number().nullable().optional(),
        terminal_id: z.number().int().nullable().optional(),
        terminal_code: z.string().nullable().optional(),
        terminal_name: z.string().nullable().optional(),
        starmap_location: StarmapLocationLinkSchema.nullable().optional(),
        date_updated: z.string().nullable().optional(),
        game_version: z.string().nullable().optional(),
        uex_link: z.string().nullable().optional(),
      })
      .loose(),
);

const VehicleArmorSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        uuid: z.string().nullable().optional(),
        health: z.number().nullable().optional(),
        signal_infrared: z.number().nullable().optional(),
        signal_electromagnetic: z.number().nullable().optional(),
        signal_cross_section: z.number().nullable().optional(),
        damage_physical: z.number().nullable().optional(),
        damage_energy: z.number().nullable().optional(),
        damage_distortion: z.number().nullable().optional(),
        damage_thermal: z.number().nullable().optional(),
        damage_biochemical: z.number().nullable().optional(),
        damage_stun: z.number().nullable().optional(),
        signal_multiplier: z
          .object({
            cross_section: z.number().nullable().optional(),
            cross_section_change: z.number().nullable().optional(),
            infrared: z.number().nullable().optional(),
            infrared_change: z.number().nullable().optional(),
            electromagnetic: z.number().nullable().optional(),
            electromagnetic_change: z.number().nullable().optional(),
          })
          .loose()
          .nullable()
          .optional(),
        damage_multiplier: z
          .object({
            physical: z.number().nullable().optional(),
            physical_change: z.number().nullable().optional(),
            energy: z.number().nullable().optional(),
            energy_change: z.number().nullable().optional(),
            distortion: z.number().nullable().optional(),
            distortion_change: z.number().nullable().optional(),
            thermal: z.number().nullable().optional(),
            thermal_change: z.number().nullable().optional(),
            biochemical: z.number().nullable().optional(),
            biochemical_change: z.number().nullable().optional(),
            stun: z.number().nullable().optional(),
            stun_change: z.number().nullable().optional(),
          })
          .loose()
          .nullable()
          .optional(),
        resistance_multiplier: z
          .object({
            physical: z.number().nullable().optional(),
            physical_change: z.number().nullable().optional(),
            energy: z.number().nullable().optional(),
            energy_change: z.number().nullable().optional(),
            distortion: z.number().nullable().optional(),
            distortion_change: z.number().nullable().optional(),
            thermal: z.number().nullable().optional(),
            thermal_change: z.number().nullable().optional(),
            biochemical: z.number().nullable().optional(),
            biochemical_change: z.number().nullable().optional(),
            stun: z.number().nullable().optional(),
            stun_change: z.number().nullable().optional(),
          })
          .loose()
          .nullable()
          .optional(),
        deflection: z
          .object({
            physical: z.number().nullable().optional(),
            energy: z.number().nullable().optional(),
            distortion: z.number().nullable().optional(),
            thermal: z.number().nullable().optional(),
            biochemical: z.number().nullable().optional(),
            stun: z.number().nullable().optional(),
          })
          .loose()
          .nullable()
          .optional(),
        penetration_resistance: z
          .object({
            base: z.number().nullable().optional(),
            physical: z.number().nullable().optional(),
            energy: z.number().nullable().optional(),
            distortion: z.number().nullable().optional(),
            thermal: z.number().nullable().optional(),
            biochemical: z.number().nullable().optional(),
            stun: z.number().nullable().optional(),
          })
          .loose()
          .nullable()
          .optional(),
      })
      .loose(),
);

const VehicleLinkSchema = z.lazy(
  (): z.ZodType =>
    z.intersection(
      z
        .object({
          uuid: z.string().optional(),
          name: z.string().optional(),
          class_name: z.string().optional(),
          career: z.string().optional(),
          role: z.string().optional(),
          size_class: z.number().int().optional(),
          size: z.number().int().optional(),
          is_vehicle: z.boolean().optional(),
          is_gravlev: z.boolean().optional(),
          is_spaceship: z.boolean().optional(),
          is_power_suit: z.boolean().optional(),
          manufacturer: ManufacturerLinkSchema.optional(),
          link: z.string().optional(),
          web_url: z.string().nullable().optional(),
          updated_at: z.string().datetime({ offset: true }).optional(),
          version: z.string().optional(),
        })
        .loose(),
      MetadataSchema,
    ),
);

const VehicleWeaponSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        class: z.string().nullable().optional(),
        type: z.string().nullable().optional(),
        capacity: z.number().int().nullable().optional(),
        range: z.number().nullable().optional(),
        rpm: z.number().nullable().optional(),
        damage: VehicleWeaponDamageSchema.nullable().optional(),
        modes: z.array(VehicleWeaponModeSchema).nullable().optional(),
        damage_per_shot: z.number().nullable().optional(),
        damages: z.array(VehicleWeaponDamageEntrySchema).nullable().optional(),
        regeneration: z.number().nullable().optional(),
        ammunition: z.record(z.string(), z.unknown()).nullable().optional(),
        spread: VehicleWeaponSpreadSchema.nullable().optional(),
        barrel_spin_time: VehicleWeaponBarrelSpinTimeSchema.nullable().optional(),
        heat: VehicleWeaponHeatSchema.nullable().optional(),
        capacitor: VehicleWeaponCapacitorSchema.nullable().optional(),
        charge: VehicleWeaponChargeSchema.nullable().optional(),
        charge_modifier: VehicleWeaponChargeModifierSchema.nullable().optional(),
        magazine_volume: z
          .object({
            micro_scu: z.number().int().nullable().optional(),
            scu: z.number().nullable().optional(),
          })
          .loose()
          .nullable()
          .optional(),
      })
      .loose(),
);

const VehicleWeaponBarrelSpinTimeSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        up: z.number().nullable().optional(),
        down: z.number().nullable().optional(),
      })
      .loose(),
);

const VehicleWeaponCapacitorSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        max_ammo_load: z.number().nullable().optional(),
        regen_per_second: z.number().nullable().optional(),
        cooldown: z.number().nullable().optional(),
        requested_ammo_load: z.number().nullable().optional(),
        costs_per_shot: z.number().nullable().optional(),
      })
      .loose(),
);

const VehicleWeaponChargeSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        time: z.number().nullable().optional(),
        overcharge_time: z.number().nullable().optional(),
        overcharged_time: z.number().nullable().optional(),
        cooldown_time: z.number().nullable().optional(),
        auto_fire: z.boolean().or(z.number()).nullable().optional(),
        require_full_charge: z.boolean().or(z.number()).nullable().optional(),
        auto_charge: z.boolean().or(z.number()).nullable().optional(),
        interpolate_bonus: z.boolean().or(z.number()).nullable().optional(),
      })
      .loose(),
);

const VehicleWeaponChargeModifierSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        damage: z.number().nullable().optional(),
        fire_rate: z.number().nullable().optional(),
        ammo_speed: z.number().nullable().optional(),
        fire_rate_override: z.number().nullable().optional(),
        pellets_override: z.number().int().nullable().optional(),
        burst_shots_override: z.number().int().nullable().optional(),
        heat_multiplier: z.number().nullable().optional(),
      })
      .loose(),
);

const VehicleWeaponDamageSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        sustained_60s: z.number().nullable().optional(),
        burst: z.number().nullable().optional(),
        alpha_total: z.number().nullable().optional(),
        max: z.number().or(z.string()).nullable().optional(),
        maximum: z.number().or(z.string()).nullable().optional(),
        alpha: VehicleWeaponDamageTypesSchema.nullable().optional(),
      })
      .loose(),
);

const VehicleWeaponDamageEntrySchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        type: z.string().nullable().optional(),
        name: z.string().nullable().optional(),
        damage: z.number().nullable().optional(),
      })
      .loose(),
);

const VehicleWeaponDamageTypesSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        physical: z.number().nullable().optional(),
        energy: z.number().nullable().optional(),
        distortion: z.number().nullable().optional(),
        thermal: z.number().nullable().optional(),
        biochemical: z.number().nullable().optional(),
        stun: z.number().nullable().optional(),
      })
      .loose(),
);

const VehicleWeaponHeatSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        per_shot: z.number().nullable().optional(),
        cooling_delay: z.number().nullable().optional(),
        cooling_per_second: z.number().nullable().optional(),
        overheat_max_shots: z.number().nullable().optional(),
        overheat_max_time: z.number().nullable().optional(),
        overheat_cooldown: z.number().nullable().optional(),
      })
      .loose(),
);

const VehicleWeaponModeSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        mode: z.string().nullable().optional(),
        localised: z.string().nullable().optional(),
        type: z.string().nullable().optional(),
        rpm: z.number().nullable().optional(),
        rounds_per_minute: z.number().nullable().optional(),
        ammo_per_shot: z.number().int().nullable().optional(),
        pellets_per_shot: z.number().int().nullable().optional(),
        damage_per_second: z.number().nullable().optional(),
        heat_per_shot: z.number().nullable().optional(),
        wear_per_shot: z.number().nullable().optional(),
        heat_per_second: z.number().nullable().optional(),
        wear_per_second: z.number().nullable().optional(),
        fire_during_spin_up: z.boolean().or(z.number()).nullable().optional(),
        shot_count: z.number().int().nullable().optional(),
        cooldown_time: z.number().nullable().optional(),
        sequence_mode: z.string().nullable().optional(),
        charge_up_time: z.number().nullable().optional(),
        charge_down_time: z.number().nullable().optional(),
        full_damage_range: z.number().nullable().optional(),
        zero_damage_range: z.number().nullable().optional(),
        hit_type: z.string().nullable().optional(),
        hit_radius: z.number().nullable().optional(),
        min_energy_draw: z.number().nullable().optional(),
        max_energy_draw: z.number().nullable().optional(),
        healing_mode: z.string().nullable().optional(),
        healing_per_second: z.number().nullable().optional(),
        ammo_per_mscu: z.number().nullable().optional(),
        medical_ammo_type: z.string().nullable().optional(),
        external_healing: z.string().nullable().optional(),
        toggle: z.boolean().or(z.number()).nullable().optional(),
        max_distance: z.number().nullable().optional(),
        max_sensor_distance: z.number().nullable().optional(),
        auto_dosage_modifier: z.number().nullable().optional(),
        healing_break_time: z.number().nullable().optional(),
        max_dose_for_auto_adjustment: z.number().nullable().optional(),
        battery_drain_per_second: z.number().nullable().optional(),
        material_efficiency: z.number().nullable().optional(),
        max_health_repair_rate: z.number().nullable().optional(),
        max_damage_map_repair_rate: z.number().nullable().optional(),
        health_to_ammo_ratio: z.number().nullable().optional(),
        ramp_up_time: z.number().nullable().optional(),
        ramp_down_time: z.number().nullable().optional(),
        max_vehicle_damage_ratio: z.number().nullable().optional(),
        repaired_material_ratio: z.number().nullable().optional(),
        salvage_can_fire_on_full: z.boolean().or(z.number()).nullable().optional(),
        damage_threshold: z.number().nullable().optional(),
        minimum_distance: z.number().nullable().optional(),
        maximum_distance: z.number().nullable().optional(),
        beam_radius: z.number().nullable().optional(),
        collection_rate: z.number().nullable().optional(),
        energy_draw: z.number().nullable().optional(),
        mining_extractor_tag: z.string().nullable().optional(),
        toggle_mode: z.boolean().or(z.string()).nullable().optional(),
      })
      .loose(),
);

const VehicleWeaponSpreadSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        min: z.number().nullable().optional(),
        max: z.number().nullable().optional(),
        minimum: z.number().nullable().optional(),
        maximum: z.number().nullable().optional(),
        first_attack: z.number().nullable().optional(),
        per_attack: z.number().nullable().optional(),
        decay: z.number().nullable().optional(),
      })
      .loose(),
);

const WeaponAttachmentBarrelAttachmentSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        attachment_point: z.string().nullable().optional(),
        type: z.string().nullable().optional(),
      })
      .loose(),
);

const WeaponAttachmentFlashlightSchema = z.lazy(
  (): z.ZodType => z.record(z.string(), WeaponAttachmentFlashlightProfileSchema),
);

const WeaponAttachmentFlashlightProfileSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        port_name: z.string().nullable().optional(),
        name: z.string().nullable().optional(),
        light_type: z.string().nullable().optional(),
        light_radius: z.number().nullable().optional(),
        intensity: z.number().nullable().optional(),
        color: WeaponAttachmentRgbColorSchema.nullable().optional(),
        color_css: z.string().nullable().optional(),
      })
      .loose(),
);

const WeaponAttachmentIronSightSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        default_range: z.number().nullable().optional(),
        max_range: z.number().nullable().optional(),
        range_increment: z.number().nullable().optional(),
        auto_zeroing_time: z.number().nullable().optional(),
        zoom_scale: z.number().nullable().optional(),
        zoom_time_scale: z.number().nullable().optional(),
        zoom_time_change: z.number().nullable().optional(),
      })
      .loose(),
);

const WeaponAttachmentLaserPointerSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        range: z.number().nullable().optional(),
        color: WeaponAttachmentRgbColorSchema.nullable().optional(),
        color_css: z.string().nullable().optional(),
      })
      .loose(),
);

const WeaponAttachmentMagazineSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        initial_ammo_count: z.number().int().nullable().optional(),
        max_ammo_count: z.number().int().nullable().optional(),
        max_restock_count: z.number().int().nullable().optional(),
      })
      .loose(),
);

const WeaponAttachmentRgbColorSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        r: z.number().nullable().optional(),
        g: z.number().nullable().optional(),
        b: z.number().nullable().optional(),
      })
      .loose(),
);

const WeaponDamageSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        type: z.string().nullable().optional(),
        name: z.string().nullable().optional(),
        damage: z.number().nullable().optional(),
      })
      .loose(),
);

const WeaponDamageEntrySchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        type: z.string().nullable().optional(),
        name: z.string().nullable().optional(),
        damage: z.number().nullable().optional(),
      })
      .loose(),
);

const WeaponModifierSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        activate_on_attach: z.boolean().or(z.number()).nullable().optional(),
        ignore_wear: z.boolean().or(z.number()).nullable().optional(),
        base: WeaponModifierBaseSchema.nullable().optional(),
        recoil: WeaponModifierRecoilSchema.nullable().optional(),
        spread: WeaponModifierSpreadSchema.nullable().optional(),
        aim: WeaponModifierAimSchema.nullable().optional(),
        regen: WeaponModifierRegenSchema.nullable().optional(),
        salvage: WeaponModifierSalvageSchema.nullable().optional(),
        zeroing: WeaponModifierZeroingSchema.nullable().optional(),
        fire_rate_multiplier: z.number().nullable().optional(),
        damage_multiplier: z.number().nullable().optional(),
        damage_over_time_multiplier: z.number().nullable().optional(),
        projectile_speed_multiplier: z.number().nullable().optional(),
        ammo_cost_multiplier: z.number().nullable().optional(),
        heat_generation_multiplier: z.number().nullable().optional(),
        sound_radius_multiplier: z.number().nullable().optional(),
        charge_time_multiplier: z.number().nullable().optional(),
      })
      .loose(),
);

const WeaponModifierAimSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        zoom_scale: z.number().nullable().optional(),
        second_zoom_scale: z.number().nullable().optional(),
        zoom_time_scale: z.number().nullable().optional(),
        zoom_time_change: z.number().nullable().optional(),
        hide_weapon_in_ads: z.boolean().or(z.number()).nullable().optional(),
        fstop_multiplier: z.number().nullable().optional(),
      })
      .loose(),
);

const WeaponModifierBaseSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        muzzle_flash_multiplier: z.number().nullable().optional(),
        muzzle_flash_change: z.number().nullable().optional(),
        fire_rate_multiplier: z.number().nullable().optional(),
        fire_rate_change: z.number().nullable().optional(),
        damage_multiplier: z.number().nullable().optional(),
        damage_change: z.number().nullable().optional(),
        projectile_speed_multiplier: z.number().nullable().optional(),
        projectile_speed_change: z.number().nullable().optional(),
        ammo_cost_multiplier: z.number().nullable().optional(),
        ammo_cost_change: z.number().nullable().optional(),
        heat_generation_multiplier: z.number().nullable().optional(),
        heat_generation_change: z.number().nullable().optional(),
        sound_radius_multiplier: z.number().nullable().optional(),
        sound_radius_change: z.number().nullable().optional(),
        charge_time_multiplier: z.number().nullable().optional(),
        charge_time_change: z.number().nullable().optional(),
      })
      .loose(),
);

const WeaponModifierRecoilSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        decay_multiplier: z.number().nullable().optional(),
        decay_change: z.number().nullable().optional(),
        multiplier: z.number().nullable().optional(),
        multiplier_change: z.number().nullable().optional(),
      })
      .loose(),
);

const WeaponModifierRegenSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        power_ratio_multiplier: z.number().nullable().optional(),
        max_ammo_load_multiplier: z.number().nullable().optional(),
        max_regen_per_sec_multiplier: z.number().nullable().optional(),
      })
      .loose(),
);

const WeaponModifierSalvageSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        salvage_speed_multiplier: z.number().nullable().optional(),
        radius_multiplier: z.number().nullable().optional(),
        extraction_efficiency: z.number().nullable().optional(),
      })
      .loose(),
);

const WeaponModifierSpreadSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        min_multiplier: z.number().nullable().optional(),
        min_change: z.number().nullable().optional(),
        max_multiplier: z.number().nullable().optional(),
        max_change: z.number().nullable().optional(),
        first_attack_multiplier: z.number().nullable().optional(),
        first_attack_change: z.number().nullable().optional(),
        per_attack_multiplier: z.number().nullable().optional(),
        per_attack_change: z.number().nullable().optional(),
        decay_multiplier: z.number().nullable().optional(),
        decay_change: z.number().nullable().optional(),
      })
      .loose(),
);

const WeaponModifierZeroingSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        default_range: z.number().nullable().optional(),
        max_range: z.number().nullable().optional(),
        range_increment: z.number().nullable().optional(),
        auto_zeroing_time: z.number().nullable().optional(),
      })
      .loose(),
);

const WeaponRackSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        pistols: z.number().int().optional(),
        rifles: z.number().int().optional(),
        gadgets: z.number().int().optional(),
        total_weapon_slots: z.number().int().optional(),
      })
      .loose(),
);

export const ItemSchema = z.lazy(
  (): z.ZodType =>
    z
      .object({
        uuid: z.string().optional(),
        slug: z.string().nullable().optional(),
        name: z.string().optional(),
        class_name: z.string().optional(),
        classification: z.string().nullable().optional(),
        classification_label: z.string().nullable().optional(),
        description: TranslationSchema.nullable().optional(),
        size: z.number().int().nullable().optional(),
        mass: z.number().nullable().optional(),
        rarity: z.enum(["Common", "Uncommon", "Rare", "Epic", "Legendary"]).nullable().optional(),
        event_source: z.array(z.string()).optional(),
        ammo_feed: ItemLinkSchema.nullable().optional(),
        is_base_variant: z.boolean().optional(),
        is_craftable: z.boolean().optional(),
        is_lootable: z.boolean().optional(),
        blueprint: z
          .array(z.union([ItemBlueprintLinkSchema, BlueprintSchema]))
          .nullable()
          .optional(),
        grade: z.string().nullable().optional(),
        class: z.string().nullable().optional(),
        description_data: z.array(ItemDescriptionDataSchema).nullable().optional(),
        manufacturer_description: z.string().nullable().optional(),
        manufacturer: ManufacturerLinkSchema.nullable().optional(),
        type: z.string().nullable().optional(),
        type_label: z.string().nullable().optional(),
        type_web_url: z.string().nullable().optional(),
        sub_type: z.string().nullable().optional(),
        sub_type_label: z.string().nullable().optional(),
        position: z.string().nullable().optional(),
        max_mounts: z.number().int().nullable().optional(),
        max_missiles: z.number().int().nullable().optional(),
        max_bombs: z.number().int().nullable().optional(),
        min_size: z.number().int().nullable().optional(),
        max_size: z.number().int().nullable().optional(),
        dimension: ItemDimensionSchema.optional(),
        inventory: ItemInventorySchema.nullable().optional(),
        tags: z.array(z.string()).nullable().optional(),
        required_tags: z.array(z.string()).nullable().optional(),
        entity_tags: z.array(z.string()).nullable().optional(),
        entity_tag_map: z
          .array(
            z
              .object({
                uuid: z.string().optional(),
                name: z.string().optional(),
              })
              .loose(),
          )
          .nullable()
          .optional(),
        interactions: z.array(z.string()).nullable().optional(),
        ports: z.array(ItemPortSchema).nullable().optional(),
        heat: ItemHeatConnectionSchema.nullable().optional(),
        temperature: ItemTemperatureSchema.nullable().optional(),
        power: ItemPowerConnectionSchema.nullable().optional(),
        distortion: ItemDistortionSchema.nullable().optional(),
        durability: ItemDurabilitySchema.nullable().optional(),
        resource_container: ResourceContainerSchema.nullable().optional(),
        resource_network: ResourceNetworkSchema.nullable().optional(),
        emission: ItemEmissionSchema.nullable().optional(),
        seat: SeatSchema.nullable().optional(),
        ammunition: AmmunitionSchema.nullable().optional(),
        temperature_resistance: TemperatureResistanceSchema.nullable().optional(),
        radiation_resistance: RadiationResistanceSchema.nullable().optional(),
        gforce_resistance: z.number().nullable().optional(),
        armor: VehicleArmorSchema.nullable().optional(),
        cooler: CoolerSchema.nullable().optional(),
        flight_controller: FlightControllerSchema.nullable().optional(),
        fuel_tank: FuelTankSchema.nullable().optional(),
        fuel_intake: FuelIntakeSchema.nullable().optional(),
        hacking_chip: HackingChipSchema.nullable().optional(),
        mining_laser: MiningLaserSchema.nullable().optional(),
        mining_module: MiningModuleSchema.nullable().optional(),
        mining_modifier: MiningModifierSchema.nullable().optional(),
        mining_gadget: MiningModuleSchema.nullable().optional(),
        quantum_drive: QuantumDriveSchema.nullable().optional(),
        quantum_interdiction_generator: QuantumInterdictionGeneratorSchema.nullable().optional(),
        self_destruct: SelfDestructSchema.nullable().optional(),
        shield: ShieldSchema.nullable().optional(),
        shield_controller: ShieldControllerSchema.nullable().optional(),
        jump_drive: JumpDriveSchema.nullable().optional(),
        thruster: ThrusterSchema.nullable().optional(),
        power_plant: PowerPlantSchema.nullable().optional(),
        radar: RadarSchema.nullable().optional(),
        cargo_grid: ItemInventorySchema.nullable().optional(),
        clothing: z.union([ClothingSchema, SuitArmorSchema]).nullable().optional(),
        suit_armor: SuitArmorSchema.nullable().optional(),
        bomb: BombSchema.nullable().optional(),
        missile: MissileSchema.nullable().optional(),
        missile_rack: MissileRackSchema.nullable().optional(),
        counter_measure: CounterMeasureSchema.nullable().optional(),
        emp: EmpSchema.nullable().optional(),
        personal_weapon: PersonalWeaponSchema.nullable().optional(),
        vehicle_weapon: VehicleWeaponSchema.nullable().optional(),
        melee_weapon: MeleeWeaponSchema.nullable().optional(),
        grenade: GrenadeSchema.nullable().optional(),
        knife: MeleeWeaponSchema.nullable().optional(),
        turret: TurretSchema.nullable().optional(),
        tractor_beam: TractorBeamSchema.nullable().optional(),
        food: FoodSchema.nullable().optional(),
        medical: MedicineSchema.nullable().optional(),
        weapon_rack: WeaponRackSchema.nullable().optional(),
        weapon_modifier: WeaponModifierSchema.nullable().optional(),
        iron_sight: WeaponAttachmentIronSightSchema.nullable().optional(),
        laser_pointer: WeaponAttachmentLaserPointerSchema.nullable().optional(),
        flashlight: WeaponAttachmentFlashlightSchema.nullable().optional(),
        magazine: WeaponAttachmentMagazineSchema.nullable().optional(),
        compensator: WeaponAttachmentBarrelAttachmentSchema.nullable().optional(),
        flash_hider: WeaponAttachmentBarrelAttachmentSchema.nullable().optional(),
        base_variant: ItemLinkSchema.nullable().optional(),
        variants: z.array(ItemLinkSchema).nullable().optional(),
        related_items: ItemRelatedItemsSchema.nullable().optional(),
        shops: z.array(z.record(z.string(), z.unknown())).nullable().optional(),
        images: z
          .array(
            z
              .object({
                source: z.string().optional(),
                thumbnail_url: z.string().nullable().optional(),
                thumbnail_width: z.number().int().nullable().optional(),
                thumbnail_height: z.number().int().nullable().optional(),
                original_url: z.string().nullable().optional(),
                original_width: z.number().int().nullable().optional(),
                original_height: z.number().int().nullable().optional(),
              })
              .loose(),
          )
          .nullable()
          .optional(),
        uex_prices: z
          .object({
            purchase: z.array(UexPriceSchema).optional(),
          })
          .loose()
          .optional(),
        vehicles: z.array(VehicleLinkSchema).nullable().optional(),
        web_url: z.string().optional(),
        link: z.string().optional(),
        updated_at: z.string().datetime({ offset: true }).optional(),
        version: z.string().optional(),
      })
      .loose(),
);
