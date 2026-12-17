"use strict";

jest.mock("../models", () => ({
  Watchlist: {
    findAll: jest.fn(),
    destroy: jest.fn(),
  },
  Item: {},
}));

const Models = require("../models");
const {
  getWatchlist,
  deleteWatchlistItem,
} = require("./watchlistController");

const createResponse = () => {
  const res = {};
  res.status = jest.fn().mockReturnValue(res);
  res.send = jest.fn().mockReturnValue(res);
  return res;
};

describe("watchlistController", () => {
  test("getWatchlist rejects a missing user id", () => {
    const res = createResponse();

    getWatchlist({ query: {} }, res);

    expect(res.status).toHaveBeenCalledWith(400);
  });

  test("getWatchlist filters by the logged-in user", async () => {
    Models.Watchlist.findAll.mockResolvedValue([
      {
        id: 7,
        item: {
          toJSON: () => ({ id: 3, ext_id: 603, media_type: "movie" }),
        },
      },
    ]);
    const res = createResponse();

    await getWatchlist({ query: { userId: "42" } }, res);

    expect(Models.Watchlist.findAll).toHaveBeenCalledWith(
      expect.objectContaining({
        where: { userId: 42 },
      }),
    );
    expect(res.status).toHaveBeenCalledWith(200);
  });

  test("deleteWatchlistItem filters the delete by user id", async () => {
    Models.Watchlist.destroy.mockResolvedValue(1);
    const res = createResponse();

    await deleteWatchlistItem(
      { params: { id: "7" }, query: { userId: "42" } },
      res,
    );

    expect(Models.Watchlist.destroy).toHaveBeenCalledWith({
      where: { id: 7, userId: 42 },
    });
    expect(res.status).toHaveBeenCalledWith(200);
  });
});
