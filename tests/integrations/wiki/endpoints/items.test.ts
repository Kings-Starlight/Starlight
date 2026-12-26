import { beforeEach, describe, expect, it, vi } from "vitest";
import { WikiClient } from "../../../../src/integrations/wiki/client";
import { fetchMock, requestMadeBy, wikiReplies } from "../helpers";
import { A03 } from "./fixtures/items.fixtures";

const client = new WikiClient();

beforeEach(() => {
  vi.stubGlobal("fetch", fetchMock);
  fetchMock.mockClear();
});

describe("items", () => {
  it("asks for all items", async () => {
    const response = await requestMadeBy(() => client.items.getItems(), "paginated", [A03]);

    expect(response.path).toBe("/api/items/");
    expect(response.query).toMatchObject({ "page[number]": "1" });
  });

  it("asks for a specific item", async () => {
    const response = await requestMadeBy(
      () => client.items.getItem("4577c7a3-76ab-4e37-91de-68862dacb964"),
      "standard",
      A03,
    );

    expect(response.path).toBe("/api/items/4577c7a3-76ab-4e37-91de-68862dacb964/");
    expect(response.query).toMatchObject({ "page[size]": "10" });
  });

  it("matches the schema", async () => {
    wikiReplies([A03], "paginated");
    await expect(client.items.getItems()).resolves.toMatchObject({ data: [A03] });
  });
});
