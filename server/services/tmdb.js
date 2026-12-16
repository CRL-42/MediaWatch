"use strict";

const TMDB_API_URL =
  process.env.TMDB_API_URL || "https://api.themoviedb.org/3";

const fetchFromTmdb = async (path, searchParams = {}) => {
  const token = process.env.TMDB_API_TOKEN;
  if (!token) {
    const error = new Error("TMDB_API_TOKEN is not configured");
    error.code = "MISSING_TOKEN";
    throw error;
  }

  const url = new URL(`${TMDB_API_URL}${path}`);
  for (const [key, value] of Object.entries(searchParams)) {
    url.searchParams.set(key, String(value));
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10_000);

  try {
    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
      },
      signal: controller.signal,
    });

    const data = await response.json();

    if (!response.ok) {
      const error = new Error(data.status_message || "Unknown TMDB error");
      error.status = response.status;
      error.code = "TMDB_BAD_RESPONSE";
      throw error;
    }

    return data;
  } finally {
    clearTimeout(timeout);
  }
};

const searchMulti = ({ query, page = 1 }) =>
  fetchFromTmdb("/search/multi", { query, page });

const getMediaDetails = ({ mediaType, id }) =>
  fetchFromTmdb(`/${mediaType}/${id}`, {
    append_to_response:
      "credits,videos,images,release_dates,content_ratings",
  });

  const TMDB = {
  searchMulti,
  getMediaDetails,
};

module.exports = TMDB