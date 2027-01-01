import type z from "zod";
import { HttpClient } from "../shared/http";
import { WikiBlueprintEndpoints } from "./endpoints/blueprints";
import { WikiCommodityEndpoints } from "./endpoints/commodities";
import { WikiFactionEndpoints } from "./endpoints/factions";
import { WikiItemEndpoints } from "./endpoints/items";
import { WikiManufacturersEndpoints } from "./endpoints/manufacturers";
import { WikiMissionsEndpoitns } from "./endpoints/missions";
import { WikiSearchEndpoints } from "./endpoints/search";
import { WikiVersionEndpoints } from "./endpoints/versions";
import {
  type WikiMetaSchema,
  type WikiPaginatedMetaSchema,
  WikiPaginatedResponseSchema,
  type WikiPaginationLinksSchema,
  WikiResponseSchema,
} from "./schemas/client";

type PaginatedResponse<T> = {
  data: T[];
  links: z.infer<typeof WikiPaginationLinksSchema>;
  meta: z.infer<typeof WikiPaginatedMetaSchema>;
};

type StandardResponse<T> = {
  data: T;
  meta: z.infer<typeof WikiMetaSchema>;
};

type ResponseFormat = "standard" | "paginated";

export class WikiClient {
  private readonly http: HttpClient;

  public pageSize: number;
  readonly blueprints: WikiBlueprintEndpoints;
  readonly commodities: WikiCommodityEndpoints;
  readonly factions: WikiFactionEndpoints;
  readonly versions: WikiVersionEndpoints;
  readonly items: WikiItemEndpoints;
  readonly search: WikiSearchEndpoints;
  readonly manufacturers: WikiManufacturersEndpoints;
  readonly missions: WikiMissionsEndpoitns;

  constructor(pageSize = 10) {
    this.http = new HttpClient({
      baseUrl: "https://api.star-citizen.wiki/api/",
      headers: {},
    });

    this.pageSize = pageSize;
    this.blueprints = new WikiBlueprintEndpoints(this);
    this.commodities = new WikiCommodityEndpoints(this);
    this.factions = new WikiFactionEndpoints(this);
    this.versions = new WikiVersionEndpoints(this);
    this.items = new WikiItemEndpoints(this);
    this.search = new WikiSearchEndpoints(this);
    this.manufacturers = new WikiManufacturersEndpoints(this);
    this.missions = new WikiMissionsEndpoitns(this);
  }

  async get<T extends z.ZodType>(
    resource: string,
    params: Record<string, string | number | boolean | null | undefined>,
    schema: T,
    format: "paginated",
  ): Promise<PaginatedResponse<z.infer<T>>>;

  async get<T extends z.ZodType>(
    resource: string,
    params: Record<string, string | number | boolean | null | undefined>,
    schema: T,
    format: "standard",
  ): Promise<StandardResponse<z.infer<T>>>;

  async get(
    resource: string,
    params: Record<string, string | number | boolean | null | undefined> = {},
    schema: z.ZodType,
    format: ResponseFormat,
  ) {
    const responseSchema =
      format === "paginated" ? WikiPaginatedResponseSchema(schema) : WikiResponseSchema(schema);

    const response = responseSchema.parse(
      await this.http.get<unknown>(`${resource}`, {
        "page[size]": format === "paginated" ? this.pageSize : undefined,
        ...params,
      }),
    );

    return response;
  }
}
