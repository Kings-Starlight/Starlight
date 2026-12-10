import { beforeEach, describe, expect, it, vi } from "vitest";
import { WikiClient } from "../../../../src/integrations/wiki/client";
import { fetchMock, requestMadeBy, wikiReplies } from "../helpers";
import { Agricium } from "./fixtures/commodities.fixtures";

const client = new WikiClient();

beforeEach(() => {
  vi.stubGlobal("fetch", fetchMock);
  fetchMock.mockClear();
});

describe("commodities", () => {
  describe("getCommodities", () => {
    it("asks for all commodities", async () => {
      const request = await requestMadeBy(() => client.commodities.getCommodities());

      expect(request.path).toBe("/api/commodities/");
      expect(request.query).toEqual({
        "page[size]": "10",
        "page[number]": "1",
        sort: "-rarity",
      });
    });

    it("asks for commodities on a specific page", async () => {
      const request = await requestMadeBy(() =>
        client.commodities.getCommodities({
          pageNumber: 3,
        }),
      );

      expect(request.path).toBe("/api/commodities/");
      expect(request.query).toEqual({
        "page[size]": "10",
        "page[number]": "3",
        sort: "-rarity",
      });
    });

    it("sorts commodities by name", async () => {
      const request = await requestMadeBy(() =>
        client.commodities.getCommodities({
          pageNumber: 1,
          sort: "name",
        }),
      );

      expect(request.query).toMatchObject({
        sort: "name",
      });
    });

    it.each([
      "key",
      "-key",
      "name",
      "-name",
      "rarity",
      "-rarity",
      "density",
      "-density",
      "instability",
      "-instability",
      "resistance",
      "-resistance",
      "signature",
      "-signature",
    ] as const)("supports sorting by %s", async (sort) => {
      const request = await requestMadeBy(() =>
        client.commodities.getCommodities({
          pageNumber: 1,
          sort,
        }),
      );

      expect(request.query).toMatchObject({ sort });
    });

    it("filters commodities by name", async () => {
      const request = await requestMadeBy(() =>
        client.commodities.getCommodities({
          pageNumber: 1,
          query: "Agricium",
        }),
      );

      expect(request.query).toMatchObject({
        "filter[query]": "Agricium",
      });
    });

    it("filters commodities used in crafting", async () => {
      const request = await requestMadeBy(() =>
        client.commodities.getCommodities({
          pageNumber: 1,
          usedInCrafting: true,
        }),
      );

      expect(request.query).toMatchObject({
        "filter[used]": "true",
      });
    });

    it("filters commodities by star system", async () => {
      const request = await requestMadeBy(() =>
        client.commodities.getCommodities({
          pageNumber: 1,
          locationSystem: "Stanton System",
        }),
      );

      expect(request.query).toMatchObject({
        "filter[system]": "Stanton System",
      });
    });

    it("filters commodities by location type", async () => {
      const request = await requestMadeBy(() =>
        client.commodities.getCommodities({
          pageNumber: 1,
          locationType: "Planet",
        }),
      );

      expect(request.query).toMatchObject({
        "filter[type]": "Planet",
      });
    });

    it("filters commodities by location", async () => {
      const request = await requestMadeBy(() =>
        client.commodities.getCommodities({
          pageNumber: 1,
          location: "ArcCorp",
        }),
      );

      expect(request.query).toMatchObject({
        "filter[location]": "ArcCorp",
      });
    });

    it("filters commodities by refined version name", async () => {
      const request = await requestMadeBy(() =>
        client.commodities.getCommodities({
          pageNumber: 1,
          refinedName: "Agricium",
        }),
      );

      expect(request.query).toMatchObject({
        "filter[refined_version]": "Agricium",
      });
    });

    it.each(["legendary", "epic", "rare", "uncommon", "common"] as const)(
      "filters commodities by %s rarity",
      async (rarity) => {
        const request = await requestMadeBy(() =>
          client.commodities.getCommodities({
            pageNumber: 1,
            rarity,
          }),
        );

        expect(request.query).toMatchObject({
          "filter[rarity]": rarity,
        });
      },
    );

    it("filters commodities by group", async () => {
      const request = await requestMadeBy(() =>
        client.commodities.getCommodities({
          pageNumber: 1,
          group: "Food",
        }),
      );

      expect(request.query).toMatchObject({
        "filter[group]": "Food",
      });
    });

    it.each([
      ["harvestable", "harvestable"],
      ["salvage", "salvage"],
      ["mineable", "mineable"],
      ["mineableByShip", "ship"],
      ["mineableByVehicle", "ground_vehicle"],
      ["mineableByFPS", "fps"],
    ] as const)("filters commodities by %s", async (filter, queryKey) => {
      const request = await requestMadeBy(() =>
        client.commodities.getCommodities({
          pageNumber: 1,
          [filter]: true,
        }),
      );

      expect(request.query).toMatchObject({
        [`filter[${queryKey}]`]: "true",
      });
    });

    it("supports explicitly false boolean filters", async () => {
      const request = await requestMadeBy(() =>
        client.commodities.getCommodities({
          pageNumber: 1,
          usedInCrafting: false,
          harvestable: false,
          salvage: false,
          mineable: false,
          mineableByShip: false,
          mineableByVehicle: false,
          mineableByFPS: false,
        }),
      );

      expect(request.query).toMatchObject({
        "filter[used]": "false",
        "filter[harvestable]": "false",
        "filter[salvage]": "false",
        "filter[mineable]": "false",
        "filter[ship]": "false",
        "filter[ground_vehicle]": "false",
        "filter[fps]": "false",
      });
    });

    it("combines multiple filters", async () => {
      const request = await requestMadeBy(() =>
        client.commodities.getCommodities({
          pageNumber: 2,
          sort: "-density",
          query: "Agricium",
          locationSystem: "Stanton System",
          locationType: "Planet",
          rarity: "rare",
          group: "Metal",
          mineable: true,
        }),
      );

      expect(request.query).toMatchObject({
        "page[number]": "2",
        sort: "-density",
        "filter[query]": "Agricium",
        "filter[system]": "Stanton System",
        "filter[type]": "Planet",
        "filter[rarity]": "rare",
        "filter[group]": "Metal",
        "filter[mineable]": "true",
      });
    });
  });

  describe("getCommodity", () => {
    it("asks for a specific commodity", async () => {
      const request = await requestMadeBy(
        () => client.commodities.getCommodity(Agricium.data.uuid),
        "standard",
        Agricium.data,
      );

      expect(request.path).toBe(`/api/commodities/${Agricium.data.uuid}/`);

      expect(request.query).toEqual({ "page[size]": "10" });
    });

    it("matches the individual commodity schema", async () => {
      wikiReplies(Agricium.data, "standard");

      await expect(client.commodities.getCommodity(Agricium.data.uuid)).resolves.toMatchObject({
        data: Agricium.data,
      });
    });
  });

  describe("getCommoditiesByLocation", () => {
    it("asks for commodities at a specific location", async () => {
      const request = await requestMadeBy(() =>
        client.commodities.getCommoditiesByLocation("arccorp"),
      );

      expect(request.path).toBe("/api/locations/arccorp/commodities/");
      expect(request.query).toEqual({
        "page[size]": "10",
        "page[number]": "1",
        sort: "-rarity",
      });
    });

    it("asks for commodities at a specific location and page", async () => {
      const request = await requestMadeBy(() =>
        client.commodities.getCommoditiesByLocation("arccorp", {
          pageNumber: 3,
          sort: "name",
        }),
      );

      expect(request.path).toBe("/api/locations/arccorp/commodities/");
      expect(request.query).toMatchObject({
        "page[number]": "3",
        sort: "name",
      });
    });

    it("filters location commodities by name", async () => {
      const request = await requestMadeBy(() =>
        client.commodities.getCommoditiesByLocation("arccorp", {
          pageNumber: 1,
          query: "Agricium",
        }),
      );

      expect(request.query).toMatchObject({
        "filter[query]": "Agricium",
      });
    });

    it("filters location commodities used in crafting", async () => {
      const request = await requestMadeBy(() =>
        client.commodities.getCommoditiesByLocation("arccorp", {
          pageNumber: 1,
          usedInCrafting: true,
        }),
      );

      expect(request.query).toMatchObject({
        "filter[used]": "true",
      });
    });

    it("filters location commodities by refined version", async () => {
      const request = await requestMadeBy(() =>
        client.commodities.getCommoditiesByLocation("arccorp", {
          pageNumber: 1,
          refinedName: "Agricium",
        }),
      );

      expect(request.query).toMatchObject({
        "filter[refined_version]": "Agricium",
      });
    });

    it("filters location commodities by rarity", async () => {
      const request = await requestMadeBy(() =>
        client.commodities.getCommoditiesByLocation("arccorp", {
          pageNumber: 1,
          rarity: "rare",
        }),
      );

      expect(request.query).toMatchObject({
        "filter[rarity]": "rare",
      });
    });

    it("filters location commodities by group", async () => {
      const request = await requestMadeBy(() =>
        client.commodities.getCommoditiesByLocation("arccorp", {
          pageNumber: 1,
          group: "Metal",
        }),
      );

      expect(request.query).toMatchObject({
        "filter[group]": "Metal",
      });
    });

    it.each([
      ["harvestable", "harvestable"],
      ["salvage", "salvage"],
      ["mineable", "mineable"],
      ["mineableByShip", "ship"],
      ["mineableByVehicle", "ground_vehicle"],
      ["mineableByFPS", "fps"],
    ] as const)("filters location commodities by %s", async (filter, queryKey) => {
      const request = await requestMadeBy(() =>
        client.commodities.getCommoditiesByLocation("arccorp", {
          pageNumber: 1,
          [filter]: true,
        }),
      );

      expect(request.query).toMatchObject({
        [`filter[${queryKey}]`]: "true",
      });
    });

    it("supports explicitly false boolean filters", async () => {
      const request = await requestMadeBy(() =>
        client.commodities.getCommoditiesByLocation("arccorp", {
          pageNumber: 1,
          usedInCrafting: false,
          harvestable: false,
          salvage: false,
          mineable: false,
          mineableByShip: false,
          mineableByVehicle: false,
          mineableByFPS: false,
        }),
      );

      expect(request.query).toMatchObject({
        "filter[used]": "false",
        "filter[harvestable]": "false",
        "filter[salvage]": "false",
        "filter[mineable]": "false",
        "filter[ship]": "false",
        "filter[ground_vehicle]": "false",
        "filter[fps]": "false",
      });
    });

    it("combines multiple filters", async () => {
      const request = await requestMadeBy(() =>
        client.commodities.getCommoditiesByLocation("arccorp", {
          pageNumber: 2,
          sort: "-density",
          query: "Agricium",
          refinedName: "Agricium",
          rarity: "epic",
          group: "Metal",
          mineable: true,
        }),
      );

      expect(request.query).toMatchObject({
        "page[number]": "2",
        sort: "-density",
        "filter[query]": "Agricium",
        "filter[refined_version]": "Agricium",
        "filter[rarity]": "epic",
        "filter[group]": "Metal",
        "filter[mineable]": "true",
      });
    });
  });
});
