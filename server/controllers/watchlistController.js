"use strict";
const Models = require("../models");

const getWatchlist = (req, res) => {
  const userId = Number(req.query.userId);

  if (!Number.isInteger(userId) || userId < 1) {
    return res.status(400).send({
      result: 400,
      error: "A valid user id is required",
    });
  }

  Models.Watchlist.findAll({
    where: { userId },
    include: [
      {
        model: Models.Item,
        as: "item",
      },
    ],
    order: [["createdAt", "DESC"]],
  })
    .then((watchlists) => {
      const data = watchlists.map((watchlist) => ({
        ...watchlist.item.toJSON(),
        watchlistId: watchlist.id,
      }));
      res.status(200).send({ result: 200, data });
    })
    .catch((err) => {
      console.log(err);
      res.status(500).send({ result: 500, error: err.message });
    });
};

const deleteWatchlistItem = (req, res) => {
  const userId = Number(req.query.userId);
  const watchlistId = Number(req.params.id);

  if (
    !Number.isInteger(userId) ||
    userId < 1 ||
    !Number.isInteger(watchlistId) ||
    watchlistId < 1
  ) {
    return res.status(400).send({
      result: 400,
      error: "A valid user id and watchlist id are required",
    });
  }

  Models.Watchlist.destroy({ where: { id: watchlistId, userId } })
    .then((data) => {
      res.status(200).send({ result: 200, data });
    })
    .catch((err) => {
      console.log(err);
      res.status(500).send({ result: 500, error: err.message });
    });
};

module.exports = {
  getWatchlist,
  deleteWatchlistItem,
};
