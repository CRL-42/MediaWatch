const express = require("express");
const router = express.Router();
const Controllers = require("../controllers");

router.get("/search", (req, res) => {
  Controllers.TMDBController.search(req, res);
});

module.exports = router;
