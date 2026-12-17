/** @jest-environment jsdom */

describe("watchlist utilities", () => {
  beforeEach(() => {
    global.fetch = jest.fn();
  });

  test("getWatchlist returns response data", async () => {
    global.fetch.mockResolvedValue({
      ok: true,
      json: jest.fn().mockResolvedValue({ data: [{ id: 1 }] }),
    });
    const { getWatchlist } = await import("./watchlist");

    await expect(getWatchlist(42)).resolves.toEqual([{ id: 1 }]);
    expect(global.fetch).toHaveBeenCalledWith("/api/watchlists?userId=42");
  });

  test("getWatchlist throws the API error", async () => {
    global.fetch.mockResolvedValue({
      ok: false,
      json: jest.fn().mockResolvedValue({ error: "Watchlist unavailable" }),
    });
    const { getWatchlist } = await import("./watchlist");

    await expect(getWatchlist(42)).rejects.toThrow("Watchlist unavailable");
  });

  test("addToWatchlist dispatches an update event", async () => {
    global.fetch.mockResolvedValue({
      ok: true,
      json: jest.fn().mockResolvedValue({ data: { id: 603 } }),
    });
    const listener = jest.fn();
    window.addEventListener("mediawatch-watchlist-updated", listener);
    const { addToWatchlist } = await import("./watchlist");

    await expect(
      addToWatchlist({ ext_id: 603, media_type: "movie" }, 42),
    ).resolves.toEqual({ id: 603 });
    expect(listener).toHaveBeenCalled();
    window.removeEventListener("mediawatch-watchlist-updated", listener);
  });
});
