"use strict";

describe("TMDB service", () => {
  const originalToken = process.env.TMDB_API_TOKEN;
  const originalUrl = process.env.TMDB_API_URL;
  const originalFetch = global.fetch;

  afterEach(() => {
    jest.resetModules();
    global.fetch = originalFetch;

    if (originalToken === undefined) {
      delete process.env.TMDB_API_TOKEN;
    } else {
      process.env.TMDB_API_TOKEN = originalToken;
    }

    if (originalUrl === undefined) {
      delete process.env.TMDB_API_URL;
    } else {
      process.env.TMDB_API_URL = originalUrl;
    }
  });

  test("throws a missing-token error before fetching", async () => {
    delete process.env.TMDB_API_TOKEN;
    global.fetch = jest.fn();
    const tmdb = require("./tmdb");

    await expect(
      tmdb.searchMulti({ query: "matrix", page: 1 }),
    ).rejects.toMatchObject({
      code: "MISSING_TOKEN",
    });
    expect(global.fetch).not.toHaveBeenCalled();
  });

  test("searches TMDB with the query and page", async () => {
    process.env.TMDB_API_TOKEN = "test-token";
    process.env.TMDB_API_URL = "https://api.example.test/3";
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: jest.fn().mockResolvedValue({ results: [] }),
    });
    const tmdb = require("./tmdb");

    await expect(
      tmdb.searchMulti({ query: "matrix", page: 2 }),
    ).resolves.toEqual({ results: [] });

    expect(global.fetch.mock.calls[0][0].toString()).toBe(
      "https://api.example.test/3/search/multi?query=matrix&page=2",
    );
  });

  test("returns a structured bad-response error", async () => {
    process.env.TMDB_API_TOKEN = "test-token";
    global.fetch = jest.fn().mockResolvedValue({
      ok: false,
      status: 404,
      json: jest.fn().mockResolvedValue({ status_message: "Not found" }),
    });
    const tmdb = require("./tmdb");

    await expect(
      tmdb.getMediaDetails({ mediaType: "movie", id: 999 }),
    ).rejects.toMatchObject({
      code: "TMDB_BAD_RESPONSE",
      status: 404,
      message: "Not found",
    });
  });
});
