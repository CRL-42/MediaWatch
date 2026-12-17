"use strict";

const request = require("supertest");

jest.mock("./models", () => ({
  User: {},
  Item: {},
  Watchlist: {},
}));

jest.mock("./services", () => ({
  TMDB: {
    searchMulti: jest.fn(),
    getMediaDetails: jest.fn(),
  },
}));

const Services = require("./services");
const app = require("./server");

describe("MediaWatch API", () => {
  test("GET / responds with the welcome message", () => {
    return request(app)
      .get("/")
      .expect("Content-Type", /json/)
      .expect(200)
      .then((response) => {
        expect(response.body).toEqual({
          message: "Welcome to MediaWatch.",
        });
      });
  });

  test("GET /api/tmdb/search => TMDB search results", () => {
    const query = "matrix";
    const page = 2;
    const data = {
      results: [{ id: 603, title: "The Matrix", media_type: "movie" }],
    };

    Services.TMDB.searchMulti.mockResolvedValue(data);

    return request(app)
      .get(`/api/tmdb/search?q=${query}&page=${page}`)
      .expect("Content-Type", /json/)
      .expect(200)
      .then((response) => {
        expect(response.body).toEqual({ result: 200, data });
        expect(Services.TMDB.searchMulti).toHaveBeenCalledWith({
          query,
          page,
        });
      });
  });

  test("GET /api/tmdb/search => missing query response", () => {
    return request(app)
      .get("/api/tmdb/search?q=%20%20%20")
      .expect("Content-Type", /json/)
      .expect(400)
      .then((response) => {
        expect(response.body).toEqual({
          result: 400,
          error: "q is required",
        });
      });
  });

  test("GET /api/tmdb/movie/603 => media details", () => {
    const data = { id: 603, title: "The Matrix", media_type: "movie" };
    Services.TMDB.getMediaDetails.mockResolvedValue(data);

    return request(app)
      .get("/api/tmdb/movie/603")
      .expect("Content-Type", /json/)
      .expect(200)
      .then((response) => {
        expect(response.body).toEqual({ result: 200, data });
        expect(Services.TMDB.getMediaDetails).toHaveBeenCalledWith({
          mediaType: "movie",
          id: 603,
        });
      });
  });
});
