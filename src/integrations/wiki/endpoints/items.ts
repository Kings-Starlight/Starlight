import type { WikiClient } from "../client";
import { ItemSchema } from "../schemas/items";

export class WikiItemEndpoints {
  constructor(private readonly client: WikiClient) {}

  async getItems(
    filters: {
      pageNumber: number;
      include?: string;
      version?: string;
      sort?: string;
      variants?: boolean;
      category?:
        | "weapons"
        | "weapon-attachments"
        | "clothes"
        | "armor"
        | "food"
        | "medical"
        | "mining-modifiers"
        | "fps-items"
        | "vehicle-weapons"
        | "vehicle-items"
        | "vehicle-flair-items"
        | "vehicle-components";
      type?: string;
      subType?: string;
      manufacturer?: string;
      className?: string;
      name?: string;
      query?: string;
      classification?: string;
      size?: number;
      grade?: number;
      class?: string;
      rarity?: string;
      eventSource?: string;
      includeIrrelevant?: boolean;
      tags?: string;
      portTags?: string;
      vehicle?: string;
    } = { pageNumber: 1 },
  ) {
    return this.client.get(
      "items",
      {
        "page[number]": filters.pageNumber,
        include: filters.include,
        version: filters.version,
        sort: filters.sort,
        "filter[variants]": filters.variants,
        "filter[category]": filters.category,
        "filter[type]": filters.type,
        "filter[sub_type]": filters.subType,
        "filter[manufacturer]": filters.manufacturer,
        "filter[class_name]": filters.className,
        "filter[name]": filters.name,
        "filter[query]": filters.query,
        "filter[classification]": filters.classification,
        "filter[size]": filters.size,
        "filter[grade]": filters.grade,
        "filter[class]": filters.class,
        "filter[rarity]": filters.rarity,
        "filter[eventSource]": filters.eventSource,
        "filter[include_irrelevant]": filters.includeIrrelevant,
        "filter[tags]": filters.tags,
        "filter[port_tags]": filters.portTags,
        "filter[vehicle]": filters.vehicle,
      },
      ItemSchema,
      "paginated",
    );
  }

  async getItem(item: string) {
    return this.client.get(`items/${item}`, {}, ItemSchema, "standard");
  }
}
