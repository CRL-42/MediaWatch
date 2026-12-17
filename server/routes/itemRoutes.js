const express = require("express");
const router = express.Router();
const Controllers = require("../controllers");

// Matches GET requst sent to /api/item/search.
router.get("/search", (req, res) => {
  Controllers.itemController.searchItems(req, res);
});

// Matches POST requests sent to /api/items/create.
router.post("/create", (req, res) => {
    Controllers.itemController.createItem(req, res);
});

module.exports = router;
