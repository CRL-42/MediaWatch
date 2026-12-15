const express = require("express");
const router = express.Router();
const Controllers = require("../controllers");

router.get("/search", (req, res) => {
  Controllers.TMDBController.search(req, res);
});

router.get("/:mediaType/:id", (req, res) => {
  Controllers.TMDBController.getDetails(req, res);
});

module.exports = router;
