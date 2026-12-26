import type { WikiClient } from "../client";
import { SearchSchema } from "../schemas/search";

export class WikiSearchEndpoints {
  constructor(private readonly client: WikiClient) {}

  async searchAll(query: string) {
    return this.client.get("search", { "filter[query]": query }, SearchSchema, "standard");
  }
}
