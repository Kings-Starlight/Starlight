import { vi } from "vitest";

export const fetchMock = vi.fn<typeof fetch>();

const standardMeta = {
  processed_at: "2026-11-29T00:00:00Z",
  resource: {
    type: "blueprint",
    uuid: "00000000-0000-4000-8000-000000000001",
    slug: "test-blueprint",
    api_url: "https://api.star-citizen.wiki/api/blueprints/test",
    web_url: "https://starcitizen.tools/Test",
    version: "4.5",
  },
};

const paginatedMeta = {
  current_page: 1,
  from: 1,
  last_page: 1,
  links: [
    {
      url: null,
      label: "1",
      page: 1,
      active: true,
    },
  ],
  path: "https://api.star-citizen.wiki/api/blueprints",
  per_page: 10,
  to: 1,
  total: 1,
};

const paginationLinks = {
  first: "https://api.star-citizen.wiki/api/blueprints?page%5Bnumber%5D=1",
  last: "https://api.star-citizen.wiki/api/blueprints?page%5Bnumber%5D=1",
  prev: null,
  next: null,
};

export function wikiReplies(data: unknown, format: "standard" | "paginated" = "paginated") {
  const body =
    format === "paginated"
      ? { data, links: paginationLinks, meta: paginatedMeta }
      : { data, meta: standardMeta };

  fetchMock.mockResolvedValueOnce(
    new Response(JSON.stringify(body), {
      status: 200,
      headers: { "content-type": "application/json" },
    }),
  );
}

/**
 * Runs a request against a fake Wiki API and reports
 * the path and query parameters it received.
 */
export async function requestMadeBy(
  call: () => Promise<unknown>,
  format: "standard" | "paginated" = "paginated",
  reply: unknown = [],
) {
  wikiReplies(reply, format);
  await call();

  const lastCall = fetchMock.mock.calls.at(-1);
  const url = new URL(String(lastCall?.[0]));

  return {
    path: url.pathname,
    query: Object.fromEntries(url.searchParams),
  };
}
