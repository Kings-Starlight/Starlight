import { beforeEach, describe, expect, it, vi } from "vitest";
import { WikiClient } from "../../../../src/integrations/wiki/client";
import { fetchMock, requestMadeBy, wikiReplies } from "../helpers";
import { Aciedo, AciedoMini } from "./fixtures/factions.fixtures";

const client = new WikiClient();

beforeEach(() => {
  vi.stubGlobal("fetch", fetchMock);
  fetchMock.mockClear();
});

describe("factions", () => {
  describe("getFactions", () => {
    it("asks for all factions", async () => {
      const request = await requestMadeBy(() => client.factions.getFactions());

      expect(request.path).toBe("/api/factions/");
      expect(request.query).toEqual({
        "page[size]": "10",
        "page[number]": "1",
        sort: "-faction_type",
      });
    });

    it("matches the schema", async () => {
      wikiReplies([AciedoMini], "paginated");

      await expect(client.factions.getFactions()).resolves.toMatchObject({ data: [AciedoMini] });
    });
  });

  describe("getFaction", () => {
    it("asks for a specific faction", async () => {
      const request = await requestMadeBy(
        () => client.factions.getFaction("4e429470-4d4e-4c2b-a4ac-4de42ada16e0"),
        "standard",
        Aciedo.data,
      );

      expect(request.path).toBe("/api/factions/4e429470-4d4e-4c2b-a4ac-4de42ada16e0/");
      expect(request.query).toEqual({ "page[size]": "10" });
    });
    it("matches the schema", async () => {
      wikiReplies(Aciedo.data, "standard");

      await expect(
        client.factions.getFaction("4e429470-4d4e-4c2b-a4ac-4de42ada16e0"),
      ).resolves.toMatchObject({ data: Aciedo.data });
    });
  });
});
