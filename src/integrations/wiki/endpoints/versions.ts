import type { WikiClient } from "../client";
import {
  GameVersionSchema,
  VersionChangelogChangesSchema,
  VersionChangelogSchema,
} from "../schemas/versions";

export class WikiVersionEndpoints {
  constructor(private readonly client: WikiClient) {}

  /**
   * Gets all known game versions
   * @param filters
   * @param filters.pageNumber used to navigate through paginated results
   * @param filters.sort sorting order. Prefix `-` for descending
   * @param filters.versionCode the version identifier
   * @param filters.channel what release channel is this version from? (i.e. live)
   * @param filters.isDefault whether this version is the current default for game data
   * @returns
   */
  async getVersions(
    filters: {
      pageNumber: number;
      sort?: "code" | "-code" | "channel" | "-channel" | "released_at" | "-released_at";
      versionCode?: string;
      channel?: string;
      isDefault?: boolean;
    } = { pageNumber: 1, sort: "-released_at" },
  ) {
    return this.client.get(
      "game-versions",
      {
        "page[number]": filters.pageNumber,
        sort: filters.sort,
        "filter[code]": filters.versionCode,
        "filter[channel]": filters.channel,
        "filter[is_default]": filters.isDefault,
      },
      GameVersionSchema,
      "paginated",
    );
  }

  /**
   * Gets the current default version for game data
   * @returns
   */
  async getDefaultVersion() {
    return this.client.get("game-versions/default", {}, GameVersionSchema, "standard");
  }

  /**
   * Get's information on a specific version
   * @param versionCode target version identifier
   * @returns
   */
  async getVersion(versionCode: string) {
    return this.client.get(`game-versions/${versionCode}`, {}, GameVersionSchema, "standard");
  }

  /**
   * Gets the top-level changelog for the target version
   * @param versionCode target version identifier
   * @returns
   */
  async getVersionChangelog(versionCode: string) {
    return this.client.get(
      `game-versions/${versionCode}/changelog`,
      {},
      VersionChangelogSchema,
      "standard",
    );
  }

  /**
   * Gets the documented changelog changes of the target version
   * @param versionCode target version identifier
   * @param filters
   * @param filters.pageNumber used to navigate through paginated results
   * @param filters.entityType return changes on specific entity types
   * @param filters.changeType return scoped change types (i.e. "added", "removed")
   * @returns
   */
  async getVersionChangelogChanges(
    versionCode: string,
    filters: {
      pageNumber: number;
      entityType?: string;
      changeType?: "added" | "removed" | "modified";
    } = { pageNumber: 1 },
  ) {
    return this.client.get(
      `game-versions/${versionCode}/changelog/changes`,
      {
        "page[number]": filters.pageNumber,
        "filter[entity_type]": filters.entityType,
        "filter[change_type]": filters.changeType,
      },
      VersionChangelogChangesSchema,
      "paginated",
    );
  }
}
