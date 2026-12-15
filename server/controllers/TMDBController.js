"use strict";

const TMDB_API_URL =
  process.env.TMDB_API_URL || "https://api.themoviedb.org/3";

const search = async (req, res) => {
  const query = typeof req.query.q === "string" ? req.query.q.trim() : "";
  const page = Number(req.query.page || 1);

  if (!query) {
    return res.status(400).send({
      result: 400,
      error: "q is required",
    });
  }

  if (!Number.isInteger(page) || page < 1) {
    return res.status(400).send({
      result: 400,
      error: "page must be a positive integer",
    });
  }

  if (!process.env.TMDB_API_TOKEN) {
    return res.status(500).send({
      result: 500,
      error: "TMDB_API_TOKEN is not configured",
    });
  }

  let timeout;

  try {
    const url = new URL(`${TMDB_API_URL}/search/multi`);
    url.searchParams.set("query", query);
    url.searchParams.set("page", String(page));

    const controller = new AbortController();
    timeout = setTimeout(() => controller.abort(), 10_000);

    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${process.env.TMDB_API_TOKEN}`,
        Accept: "application/json",
      },
      signal: controller.signal,
    });

    const data = await response.json();

    if (!response.ok) {
      console.error(
        `TMDB search failed with status ${response.status}:`,
        data.status_message || "Unknown TMDB error",
      );
      return res.status(502).send({
        result: 502,
        error: "TMDB search failed",
      });
    }

    return res.status(200).send({ result: 200, data });
  } catch (error) {
    console.error("TMDB search request failed:", error);
    return res.status(502).send({
      result: 502,
      error: "Unable to reach TMDB",
    });
  } finally {
    if (typeof timeout !== "undefined") {
      clearTimeout(timeout);
    }
  }
};

const getDetails = async (req, res) => {
  const mediaType = req.params.mediaType;
  const id = Number(req.params.id);

  if (!["movie", "tv"].includes(mediaType) || !Number.isInteger(id) || id < 1) {
    return res.status(400).send({
      result: 400,
      error: "A valid movie or TV id is required",
    });
  }

  if (!process.env.TMDB_API_TOKEN) {
    return res.status(500).send({
      result: 500,
      error: "TMDB_API_TOKEN is not configured",
    });
  }

  let timeout;

  try {
    const url = new URL(`${TMDB_API_URL}/${mediaType}/${id}`);
    url.searchParams.set(
      "append_to_response",
      "credits,videos,images,release_dates,content_ratings",
    );

    const controller = new AbortController();
    timeout = setTimeout(() => controller.abort(), 10_000);

    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${process.env.TMDB_API_TOKEN}`,
        Accept: "application/json",
      },
      signal: controller.signal,
    });

    const data = await response.json();

    if (!response.ok) {
      console.error(
        `TMDB details failed with status ${response.status}:`,
        data.status_message || "Unknown TMDB error",
      );
      return res.status(502).send({
        result: 502,
        error: "TMDB details request failed",
      });
    }

    return res.status(200).send({ result: 200, data });
  } catch (error) {
    console.error("TMDB details request failed:", error);
    return res.status(502).send({
      result: 502,
      error: "Unable to reach TMDB",
    });
  } finally {
    if (typeof timeout !== "undefined") {
      clearTimeout(timeout);
    }
  }
};

module.exports = {
  search,
  getDetails,
};
