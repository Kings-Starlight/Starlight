import { beforeEach, describe, expect, it, vi } from "vitest";
import { WikiClient } from "../../../../src/integrations/wiki/client";
import { fetchMock, requestMadeBy, wikiReplies } from "../helpers";
import { testBlueprint } from "./fixtures/blueprints.fixtures";

const client = new WikiClient();

beforeEach(() => {
  vi.stubGlobal("fetch", fetchMock);
});

describe("blueprints", () => {
  it("asks for all blueprints", async () => {
    const request = await requestMadeBy(() => client.blueprints.getBlueprints());

    expect(request.path).toBe("/api/blueprints/");
    expect(request.query).toEqual({
      "page[size]": "10",
      "page[number]": "1",
      sort: "-craft_time_seconds",
    });
  });

  it("asks for blueprints on a specific page", async () => {
    const request = await requestMadeBy(() =>
      client.blueprints.getBlueprints({
        pageNumber: 3,
        sort: "-craft_time_seconds",
      }),
    );

    expect(request.path).toBe("/api/blueprints/");
    expect(request.query).toEqual({
      "page[size]": "10",
      "page[number]": "3",
      sort: "-craft_time_seconds",
    });
  });

  it("sorts blueprints by ingredient count", async () => {
    const request = await requestMadeBy(() =>
      client.blueprints.getBlueprints({
        pageNumber: 1,
        sort: "ingredient_count",
      }),
    );

    expect(request.query).toMatchObject({
      sort: "ingredient_count",
    });
  });

  it("filters blueprints by crafted item name", async () => {
    const request = await requestMadeBy(() =>
      client.blueprints.getBlueprints({
        pageNumber: 1,
        sort: "-craft_time_seconds",
        query: "P4-AR",
      }),
    );

    expect(request.query).toMatchObject({
      "filter[query]": "P4-AR",
    });
  });

  it("filters blueprints by output UUID", async () => {
    const request = await requestMadeBy(() =>
      client.blueprints.getBlueprints({
        pageNumber: 1,
        sort: "-craft_time_seconds",
        outputUUID: "output-uuid",
      }),
    );

    expect(request.query).toMatchObject({
      "filter[output.uuid]": "output-uuid",
    });
  });

  it("filters blueprints by output type", async () => {
    const request = await requestMadeBy(() =>
      client.blueprints.getBlueprints({
        pageNumber: 1,
        sort: "-craft_time_seconds",
        outputType: "WeaponPersonal",
      }),
    );

    expect(request.query).toMatchObject({
      "filter[output.type]": "WeaponPersonal",
    });
  });

  it("filters blueprints by ingredient", async () => {
    const request = await requestMadeBy(() =>
      client.blueprints.getBlueprints({
        pageNumber: 1,
        sort: "-craft_time_seconds",
        ingredient: "Aluminum",
      }),
    );

    expect(request.query).toMatchObject({
      "filter[ingredient]": "Aluminum",
    });
  });

  it("matches the blueprint schema", async () => {
    wikiReplies([testBlueprint]);

    await expect(client.blueprints.getBlueprints()).resolves.toMatchObject({
      data: [testBlueprint],
    });
  });

  it("asks for a specific blueprint", async () => {
    const request = await requestMadeBy(
      () => client.blueprints.getBlueprint(testBlueprint.uuid),
      "standard",
      testBlueprint,
    );

    expect(request.path).toBe(`/api/blueprints/${testBlueprint.uuid}/`);
  });

  it("matches the individual blueprint schema", async () => {
    wikiReplies(testBlueprint, "standard");

    await expect(client.blueprints.getBlueprint(testBlueprint.uuid)).resolves.toMatchObject({
      data: testBlueprint,
    });
  });
});
