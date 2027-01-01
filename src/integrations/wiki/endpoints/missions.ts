import type { WikiClient } from "../client";
import { MissionMiniSchema, MissionSchema } from "../schemas/missions";

export class WikiMissionsEndpoitns {
  constructor(private readonly client: WikiClient) {}

  async getMissions(
    filters: {
      pageNumber?: number;
      sort?:
        | "title"
        | "-title"
        | "mission_giver"
        | "-mission_giver"
        | "rank_index"
        | "-rank_index"
        | "reward_min"
        | "-reward_min"
        | "reward_max"
        | "-reward_max"
        | "time_to_complete_minutes"
        | "-time_to_complete_minutes"
        | "max_players_per_instance"
        | "-max_players_per_instance"
        | "reputation_amount"
        | "-reputation_amount";
      missionGiver?: string;
      faction?: string;
      starSystem?: string;
      illegal?: boolean;
      shareable?: boolean;
      oneTime?: boolean;
      availableInPrison?: boolean;
      hasCombat?: boolean;
      hasDefendObjective?: boolean;
      rankIndex?: number;
      hasPrerequisites?: boolean;
      minEnemies?: number;
      maxEnemies?: number;
      minReward?: number;
      maxReward?: number;
      title?: string;
      description?: string;
      query?: string;
      rewardScope?: string;
      hasBlueprints?: boolean;
      reputationScope?: string;
      blueprintName?: string;
      location?: string;
      grouped?: boolean;
    } = {},
  ) {
    return this.client.get(
      "missions",
      {
        "page[number]": filters.pageNumber,
        sort: filters.sort,
        "filter[missionGiver]": filters.missionGiver,
        "filter[faction]": filters.faction,
        "filter[starSystem]": filters.starSystem,
        "filter[illegal]": filters.illegal,
        "filter[shareable]": filters.shareable,
        "filter[once_only]": filters.oneTime,
        "filter[available_in_prison]": filters.availableInPrison,
        "filter[has_combat]": filters.hasCombat,
        "filter[has_defend_objective]": filters.hasDefendObjective,
        "filter[rank_index]": filters.rankIndex,
        "filter[has_prerequisites]": filters.hasPrerequisites,
        "filter[min_enemies]": filters.minEnemies,
        "filter[max_enemies]": filters.maxEnemies,
        "filter[reward_min]": filters.minReward,
        "filter[reward_max]": filters.maxReward,
        "filter[title]": filters.title,
        "filter[description]": filters.description,
        "filter[query]": filters.query,
        "filter[reward_scope]": filters.rewardScope,
        "filter[has_blueprints]": filters.hasBlueprints,
        "filter[reputation_scope]": filters.reputationScope,
        "filter[blueprint_name]": filters.blueprintName,
        "filter[location]": filters.location,
        "filter[grouped]": filters.grouped,
      },
      MissionMiniSchema,
      "paginated",
    );
  }

  async getMission(mission: string) {
    return this.client.get(`missions/${mission}`, {}, MissionSchema, "standard");
  }
}
