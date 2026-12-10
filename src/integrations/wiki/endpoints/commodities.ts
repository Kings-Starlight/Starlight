import z from "zod";
import type { WikiClient } from "../client";
import { CommodityDetailSchema, CommoditySchema } from "../schemas/commodities";

export class WikiCommodityEndpoints {
  constructor(private readonly client: WikiClient) {}

  /**
   * Gets a paginated list of all known commodities.
   * Provides some filters for narrowing the search scope
   * @param filters
   * @param filters.pageNumber Used to navigate through paginated results
   * @param filters.sort Used to sort the returned results. prefix `-` for descending
   * @param filters.query Search for commodity by name
   * @param filters.usedInCrafting Seach for commodities that are only used in crafting
   * @param filters.locationSystem Filter results by star system
   * @param filters.locationType Filter results by location type (I.e. Planet)
   * @param filters.location Filter results by specific location
   * @param filters.refinedName Name of the commodities refined version
   * @param filters.rarity Filter by rarity
   * @param filters.group Filter by the group the commodity belongs to (i.e. food)
   * @param filters.harvestable Filter by commodities that can be harvested
   * @param filters.salvage Filter by commodities obtained from salvage
   * @param filters.mineable Filter by commodities that are mineable
   * @param filters.mineableByShip Filter mineable commodities by whether they need a ship to mine them
   * @param filters.mineableByVehicle Filter mineable commodities by whether they need a ground vehicle to mine them
   * @param filters.mineableByFPS Filter mineable commodities by whether they can by mined in FPS
   * @returns
   */
  async getCommodities(
    filters: {
      pageNumber: number;
      sort?:
        | "key"
        | "-key"
        | "name"
        | "-name"
        | "rarity"
        | "-rarity"
        | "density"
        | "-density"
        | "instability"
        | "-instability"
        | "resistance"
        | "-resistance"
        | "signature"
        | "-signature";
      query?: string;
      usedInCrafting?: boolean;
      locationSystem?: string;
      locationType?: string;
      location?: string;
      refinedName?: string;
      rarity?: "legendary" | "epic" | "rare" | "uncommon" | "common" | null;
      group?: string;
      harvestable?: boolean;
      salvage?: boolean;
      mineable?: boolean;
      mineableByShip?: boolean;
      mineableByVehicle?: boolean;
      mineableByFPS?: boolean;
    } = { pageNumber: 1, sort: "-rarity" },
  ) {
    return this.client.get(
      "commodities",
      {
        "page[number]": filters.pageNumber,
        sort: filters.sort ?? "-rarity",
        "filter[query]": filters.query,
        "filter[used]": filters.usedInCrafting,
        "filter[system]": filters.locationSystem,
        "filter[type]": filters.locationType,
        "filter[location]": filters.location,
        "filter[refined_version]": filters.refinedName,
        "filter[rarity]": filters.rarity,
        "filter[group]": filters.group,
        "filter[harvestable]": filters.harvestable,
        "filter[salvage]": filters.salvage,
        "filter[mineable]": filters.mineable,
        "filter[ship]": filters.mineableByShip,
        "filter[ground_vehicle]": filters.mineableByVehicle,
        "filter[fps]": filters.mineableByFPS,
      },
      CommoditySchema,
      "paginated",
    );
  }

  /**
   * gets details on a specific commodity
   * @param commodityName Name of the target commodity
   * @param filters
   * @param filters.include comma-separated relationships to include, i.e. 'blueprints,items'
   * @returns
   */
  async getCommodity(commodityName: string, filters: { include?: string } = {}) {
    return this.client.get(
      `commodities/${commodityName}`,
      {
        include: filters.include,
      },
      CommodityDetailSchema,
      "standard",
    );
  }

  /**
   * Gets a paginated list of all commodities at a location
   * Provides some filters for narrowing the search scope
   * @param location UUID or slug of the target location
   * @param filters
   * @param filters.pageNumber Used to navigate through paginated results
   * @param filters.sort Used to sort the returned results. prefix `-` for descending
   * @param filters.query Search for commodity by name
   * @param filters.usedInCrafting Seach for commodities that are only used in crafting
   * @param filters.refinedName Name of the commodities refined version
   * @param filters.rarity Filter by rarity
   * @param filters.group Filter by the group the commodity belongs to (i.e. food)
   * @param filters.harvestable Filter by commodities that can be harvested
   * @param filters.salvage Filter by commodities obtained from salvage
   * @param filters.mineable Filter by commodities that are mineable
   * @param filters.mineableByShip Filter mineable commodities by whether they need a ship to mine them
   * @param filters.mineableByVehicle Filter mineable commodities by whether they need a ground vehicle to mine them
   * @param filters.mineableByFPS Filter mineable commodities by whether they can by mined in FPS
   * @returns
   */
  async getCommoditiesByLocation(
    location: string,
    filters: {
      pageNumber: number;
      sort?:
        | "key"
        | "-key"
        | "name"
        | "-name"
        | "rarity"
        | "-rarity"
        | "density"
        | "-density"
        | "instability"
        | "-instability"
        | "resistance"
        | "-resistance"
        | "signature"
        | "-signature";
      query?: string;
      usedInCrafting?: boolean;
      refinedName?: string;
      rarity?: "legendary" | "epic" | "rare" | "uncommon" | "common" | null;
      group?: string;
      harvestable?: boolean;
      salvage?: boolean;
      mineable?: boolean;
      mineableByShip?: boolean;
      mineableByVehicle?: boolean;
      mineableByFPS?: boolean;
    } = { pageNumber: 1, sort: "-rarity" },
  ) {
    return this.client.get(
      `locations/${location}/commodities`,
      {
        "page[number]": filters.pageNumber,
        sort: filters.sort ?? "-rarity",
        "filter[query]": filters.query,
        "filter[used]": filters.usedInCrafting,
        "filter[refined_version]": filters.refinedName,
        "filter[rarity]": filters.rarity,
        "filter[group]": filters.group,
        "filter[harvestable]": filters.harvestable,
        "filter[salvage]": filters.salvage,
        "filter[mineable]": filters.mineable,
        "filter[ship]": filters.mineableByShip,
        "filter[ground_vehicle]": filters.mineableByVehicle,
        "filter[fps]": filters.mineableByFPS,
      },
      CommoditySchema,
      "paginated",
    );
  }
}
