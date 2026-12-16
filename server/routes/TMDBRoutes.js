const express = require("express");
const router = express.Router();
const Controllers = require("../controllers");

router.get("/search", (req, res) => {
  Controllers.tmdbController.search(req, res);
});

router.get("/:mediaType/:id", (req, res) => {
  Controllers.tmdbController.getDetails(req, res);
});

module.exports = router;
