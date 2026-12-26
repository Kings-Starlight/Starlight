import { beforeEach, describe, expect, it, vi } from "vitest";
import { WikiClient } from "../../../../src/integrations/wiki/client";
import { fetchMock, requestMadeBy, wikiReplies } from "../helpers";
import { Aegis } from "./fixtures/manufacturers.fixtures";

const client = new WikiClient();

beforeEach(() => {
  vi.stubGlobal("fetch", fetchMock);
  fetchMock.mockClear();
});

describe("Manufacturers", () => {
  it("asks for all manufacturers", async () => {
    const request = await requestMadeBy(() => client.manufacturers.getManufacturers());

    expect(request.path).toBe("/api/manufacturers/");
    expect(request.query).toEqual({
      "page[size]": "10",
    });
  });

  it("asks for a specific manufacturer", async () => {
    const request = await requestMadeBy(
      () => client.manufacturers.getManufacturer("Aegis"),
      "standard",
      Aegis,
    );

    expect(request.path).toBe("/api/manufacturers/Aegis/");
    expect(request.query).toMatchObject({ "page[size]": "10" });
  });

  it("matches the schema", async () => {
    wikiReplies([Aegis], "paginated");

    await expect(client.manufacturers.getManufacturers()).resolves.toMatchObject({ data: [Aegis] });
  });
});
