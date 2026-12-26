import z from "zod";
import type { WikiClient } from "../client";
import { ManufacturerSchema } from "../schemas/manufacturers";

export class WikiManufacturersEndpoints {
  constructor(private readonly client: WikiClient) {}

  async getManufacturers(filters: { pageNumber?: number; name?: string } = {}) {
    return this.client.get(
      "manufacturers",
      { "page[number]": filters.pageNumber, "filter[name]": filters.name },
      ManufacturerSchema,
      "paginated",
    );
  }

  async getManufacturer(manufacturer: string) {
    return this.client.get(`manufacturers/${manufacturer}`, {}, ManufacturerSchema, "standard");
  }
}
