import type { WikiClient } from "../client";
import { FactionMiniSchema, FactionSchema } from "../schemas/factions";

export class WikiFactionEndpoints {
  constructor(private readonly client: WikiClient) {}

  /**
   * Gets brief paginated overview of all known factions
   * @param filters
   * @param filters.pageNumber what page of results to look return
   * @param filters.sort sorting order. Prefix `-` for descending
   * @param filters.query search by name or description
   * @param filters.factionType what kind of faction is this? i.e. lawful, PrivateSecurity
   * @param filters.hasRep does this faction allow you to gain reputation with them?
   * @param filters.lawful is this faction law-abiding
   * @param filters.NPCControlled whether this faction is run by NPCs
   * @param filters.hiddenInDelphi Whether or not the faction appears in the ingame Delphi app
   * @returns
   */
  async getFactions(
    filters: {
      pageNumber: number;
      sort?: "faction_type" | "-faction_type";
      query?: string;
      factionType?: string;
      hasRep?: boolean;
      lawful?: boolean;
      NPCControlled?: boolean;
      hiddenInDelphi?: boolean;
    } = { pageNumber: 1, sort: "-faction_type" },
  ) {
    return this.client.get(
      "factions",
      {
        "page[number]": filters.pageNumber,
        sort: filters.sort,
        "filter[faction_type]": filters.factionType,
        "filter[has_reputation]": filters.hasRep,
        "filter[lawful]": filters.lawful,
        "filter[is_npc]": filters.NPCControlled,
        "filter[hide_in_delphi_app]": filters.hiddenInDelphi,
        "filter[query]": filters.query,
      },
      FactionMiniSchema,
      "paginated",
    );
  }

  /**
   * Gets complete details on a specified faction
   * @param faction the UUID of the target faction
   * @returns
   */
  async getFaction(faction: string) {
    return this.client.get(`factions/${faction}`, {}, FactionSchema, "standard");
  }
}
