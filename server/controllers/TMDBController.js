"use strict";
const Services = require('../services');

// Search TMDB for media content matching the query.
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

  try {
    const data = await Services.TMDB.searchMulti({ query, page });
    return res.status(200).send({ result: 200, data });
  } catch (error) {
    if (error.code === "MISSING_TOKEN") {
      return res.status(500).send({
        result: 500,
        error: error.message,
      });
    }

    if (error.code === "TMDB_BAD_RESPONSE") {
      console.error(
        `TMDB search failed with status ${error.status}:`,
        error.message,
      );
      return res.status(502).send({
        result: 502,
        error: "TMDB search failed",
      });
    }

    console.error("TMDB search request failed:", error);
    return res.status(502).send({
      result: 502,
      error: "Unable to reach TMDB",
    });
  }
};

// Get details of the items from TMDB.
const getDetails = async (req, res) => {
  const mediaType = req.params.mediaType;
  const id = Number(req.params.id);

  if (!["movie", "tv"].includes(mediaType) || !Number.isInteger(id) || id < 1) {
    return res.status(400).send({
      result: 400,
      error: "A valid movie or TV id is required",
    });
  }

  try {
    const data = await Services.TMDB.getMediaDetails({ mediaType, id });
    return res.status(200).send({ result: 200, data });
  } catch (error) {
    if (error.code === "MISSING_TOKEN") {
      return res.status(500).send({
        result: 500,
        error: error.message,
      });
    }

    if (error.code === "TMDB_BAD_RESPONSE") {
      console.error(
        `TMDB details failed with status ${error.status}:`,
        error.message,
      );
      return res.status(502).send({
        result: 502,
        error: "TMDB details request failed",
      });
    }

    console.error("TMDB details request failed:", error);
    return res.status(502).send({
      result: 502,
      error: "Unable to reach TMDB",
    });
  }
};

module.exports = {
  search,
  getDetails,
};