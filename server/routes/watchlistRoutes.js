const express = require("express");
const router = express.Router();
const Controllers = require("../controllers");

router.get("/", (req, res) => {
  Controllers.watchlistController.getWatchlist(req, res);
});

router.delete("/:id", (req, res) => {
  Controllers.watchlistController.deleteWatchlistItem(req, res);
});

module.exports = router;
