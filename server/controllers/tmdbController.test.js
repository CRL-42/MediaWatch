"use strict";

jest.mock("../services", () => ({
  TMDB: {
    searchMulti: jest.fn(),
    getMediaDetails: jest.fn(),
  },
}));

const Services = require("../services");
const { search, getDetails } = require("./tmdbController");

const createResponse = () => {
  const res = {};
  res.status = jest.fn().mockReturnValue(res);
  res.send = jest.fn().mockReturnValue(res);
  return res;
};

describe("tmdbController", () => {
  test("search rejects a missing query", () => {
    const req = { query: { q: "   " } };
    const res = createResponse();

    search(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({
      result: 400,
      error: "q is required",
    });
  });

  test("search rejects an invalid page", () => {
    const req = { query: { q: "matrix", page: "0" } };
    const res = createResponse();

    search(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({
      result: 400,
      error: "page must be a positive integer",
    });
  });

  test("search returns TMDB results", async () => {
    const data = { results: [{ id: 603 }] };
    Services.TMDB.searchMulti.mockResolvedValue(data);
    const req = { query: { q: " matrix ", page: "2" } };
    const res = createResponse();

    await search(req, res);

    expect(Services.TMDB.searchMulti).toHaveBeenCalledWith({
      query: "matrix",
      page: 2,
    });
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith({ result: 200, data });
  });

  test("getDetails rejects an invalid media type", () => {
    const req = { params: { mediaType: "person", id: "123" } };
    const res = createResponse();

    getDetails(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
  });

  test("getDetails returns details for a valid item", async () => {
    const data = { id: 603, title: "The Matrix" };
    Services.TMDB.getMediaDetails.mockResolvedValue(data);
    const req = { params: { mediaType: "movie", id: "603" } };
    const res = createResponse();

    await getDetails(req, res);

    expect(Services.TMDB.getMediaDetails).toHaveBeenCalledWith({
      mediaType: "movie",
      id: 603,
    });
    expect(res.status).toHaveBeenCalledWith(200);
  });
});
