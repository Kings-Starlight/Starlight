import { beforeEach, describe, expect, it, vi } from "vitest";
import { WikiClient } from "../../../../src/integrations/wiki/client";
import { fetchMock, requestMadeBy, wikiReplies } from "../helpers";
import { Search } from "./fixtures/search.fixtures";

const client = new WikiClient();

beforeEach(() => {
  vi.stubGlobal("fetch", fetchMock);
  fetchMock.mockClear();
});

describe("Search", () => {
  it("asks for the provided query", async () => {
    const request = await requestMadeBy(() => client.search.searchAll("Anvil"));

    expect(request.path).toBe("/api/search/");
    expect(request.query).toEqual({
      "page[size]": "10",
      "filter[query]": "Anvil",
    });
  });

  it("matches the schema", async () => {
    wikiReplies(Search, "standard");

    await expect(client.search.searchAll("A03")).resolves.toMatchObject({ data: Search });
  });
});
