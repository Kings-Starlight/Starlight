import { beforeEach, describe, expect, it, vi } from "vitest";
import { WikiClient } from "../../../../src/integrations/wiki/client";
import { fetchMock, requestMadeBy, wikiReplies } from "../helpers";
import { A03 } from "./fixtures/items.fixtures";
import { Mission, Missions } from "./fixtures/missions.fixtures";

const client = new WikiClient();

beforeEach(() => {
  vi.stubGlobal("fetch", fetchMock);
  fetchMock.mockClear();
});

describe("missions", () => {
  it("asks for all missions", async () => {
    const response = await requestMadeBy(
      () => client.missions.getMissions(),
      "paginated",
      Missions,
    );

    expect(response.path).toBe("/api/missions");
    expect(response.query).toMatchObject({ "page[size]": "10" });
  });
  it("matches the missions schema", async () => {
    wikiReplies(Missions, "paginated");
    await expect(client.missions.getMissions()).resolves.toMatchObject({ data: Missions });
  });

  it("asks for a specific mission", async () => {
    const response = await requestMadeBy(
      () => client.missions.getMission("07a20a9f-272a-4fcb-a3b1-e2987cf3e875"),
      "standard",
      Mission,
    );

    expect(response.path).toBe("/api/missions/07a20a9f-272a-4fcb-a3b1-e2987cf3e875");
    expect(response.query).toMatchObject({});
  });
  it("matches the mission schema", async () => {
    wikiReplies(Mission, "standard");
    await expect(
      client.missions.getMission("07a20a9f-272a-4fcb-a3b1-e2987cf3e875"),
    ).resolves.toMatchObject({ data: Mission });
  });
});
