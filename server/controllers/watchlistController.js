"use strict";
const Models = require("../models");

const getWatchlist = (req, res) => {
  Models.Watchlist.findAll({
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
  Models.Watchlist.destroy({ where: { id: req.params.id } })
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
