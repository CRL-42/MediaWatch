const express = require("express");
const router = express.Router();
const Controllers = require("../controllers");

// Matches GET requests sent to /api/items.
router.get("/", (req, res) => {
  Controllers.itemController.getItems(req, res);
});

// Matches GET requst sent to /api/item/search.
router.get("/search", (req, res) => {
  Controllers.itemController.searchItems(req, res);
});

// Matches POST requests sent to /api/items/create.
router.post("/create", (req, res) => {
    Controllers.itemController.createItem(req, res);
});

// Matches GET requests sent to /api/items/(id).
router.get("/:id", (req, res) => {
  Controllers.itemController.getItemById(req, res);
});

// Matches PUT requests to /api/items/(id).
router.put("/:id", (req, res) => {
  Controllers.itemController.updateItem(req, res);
});

// Matches DELETE requests to /api/items/(id).
router.delete("/:id", (req, res) => {
  Controllers.itemController.deleteItem(req, res);
});

module.exports = router;
