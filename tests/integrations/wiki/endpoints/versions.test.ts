import { beforeEach, describe, expect, it, vi } from "vitest";
import { WikiClient } from "../../../../src/integrations/wiki/client";
import { fetchMock, requestMadeBy, wikiReplies } from "../helpers";
import {
  Version,
  VersionChangelog,
  VersionChangelogChanges,
  Versions,
} from "./fixtures/versions.fixtures";

const client = new WikiClient();

beforeEach(() => {
  vi.stubGlobal("fetch", fetchMock);
  fetchMock.mockClear();
});

describe("versions", () => {
  describe("getVersions", () => {
    it("asks for all versions", async () => {
      const response = await requestMadeBy(
        () => client.versions.getVersions(),
        "paginated",
        Versions,
      );

      expect(response.path).toBe("/api/game-versions/");
      expect(response.query).toMatchObject({
        "page[number]": "1",
      });
    });
    it("matches the schema", async () => {
      wikiReplies(Versions);
      await expect(client.versions.getVersions()).resolves.toMatchObject({ data: Versions });
    });
  });
  describe("getDefaultVersion", () => {
    it("gets the default version", async () => {
      const response = await requestMadeBy(
        () => client.versions.getDefaultVersion(),
        "standard",
        Version,
      );

      expect(response.path).toBe("/api/game-versions/default/");
      expect(response.query).toMatchObject({
        "page[size]": "10",
      });
    });
    it("matches the schema", async () => {
      wikiReplies(Version, "standard");

      await expect(client.versions.getDefaultVersion()).resolves.toMatchObject({ data: Version });
    });
  });
  describe("getVersion", () => {
    it("gets the specified version", async () => {
      const response = await requestMadeBy(
        () => client.versions.getVersion("4.10.3-LIVE.13165946"),
        "standard",
        Version,
      );

      expect(response.path).toBe("/api/game-versions/4.10.3-LIVE.13165946/");
      expect(response.query).toMatchObject({
        "page[size]": "10",
      });
    });
    it("matches the schema", async () => {
      wikiReplies(Version, "standard");

      await expect(client.versions.getVersion("4.10.3-LIVE.13165946")).resolves.toMatchObject({
        data: Version,
      });
    });
  });
  describe("getVersionChangelog", () => {
    it("gets the specified version changelog", async () => {
      const response = await requestMadeBy(
        () => client.versions.getVersionChangelog("4.10.3-LIVE.13165946"),
        "standard",
        VersionChangelog,
      );

      expect(response.path).toBe("/api/game-versions/4.10.3-LIVE.13165946/changelog/");
      expect(response.query).toMatchObject({
        "page[size]": "10",
      });
    });
    it("matches the schema", async () => {
      wikiReplies(VersionChangelog, "standard");

      await expect(
        client.versions.getVersionChangelog("4.10.3-LIVE.13165946"),
      ).resolves.toMatchObject({
        data: VersionChangelog,
      });
    });
  });
  describe("getVersionChangelogChanges", () => {
    it("gets the specified version changes", async () => {
      const response = await requestMadeBy(
        () => client.versions.getVersionChangelogChanges("4.10.3-LIVE.13165946"),
        "paginated",
        VersionChangelogChanges,
      );

      expect(response.path).toBe("/api/game-versions/4.10.3-LIVE.13165946/changelog/changes/");
      expect(response.query).toMatchObject({
        "page[size]": "10",
        "page[number]": "1",
      });
    });
    it("matches the schema", async () => {
      wikiReplies(VersionChangelogChanges, "paginated");

      await expect(
        client.versions.getVersionChangelogChanges("4.10.3-LIVE.13165946"),
      ).resolves.toMatchObject({
        data: VersionChangelogChanges,
      });
    });
  });
});
