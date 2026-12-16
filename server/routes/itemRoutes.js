const express = require("express");
const router = express.Router();
const Controllers = require("../controllers");

// matches GET requests sent to /api/items
router.get("/", (req, res) => {
  Controllers.itemController.getItems(req, res);
});

router.get("/search", (req, res) => {
  Controllers.itemController.searchItems(req, res);
});

// matches POST requests sent to /api/items/create
router.post("/create", (req, res) => {
    Controllers.itemController.createItem(req, res);
});

// matches GET requests sent to /api/items/(id)
router.get("/:id", (req, res) => {
  Controllers.itemController.getItemById(req, res);
});

// matches PUT requests to /api/items/(id)
router.put("/:id", (req, res) => {
  Controllers.itemController.updateItem(req, res);
});

// matches DELETE requests to /api/items/(id)
router.delete("/:id", (req, res) => {
  Controllers.itemController.deleteItem(req, res);
});

module.exports = router;
