const express = require("express");
const router = express.Router();
const Controllers = require("../controllers");

// matches GET requests sent to /api/users
router.get("/", (req, res) => {
  Controllers.userController.getUsers(req, res);
});

// matches POST requests sent to /api/users/create
router.post("/create", (req, res) => {
    Controllers.userController.createUser(req, res);
});

router.post("/login", (req, res) => {
  Controllers.userController.loginUser(req, res);
});

// matches GET requests sent to /api/users/(id)
router.get("/:id", (req, res) => {
  Controllers.userController.getUserById(req, res);
});

// matches PUT requests to /api/users/(id)
router.put("/:id", (req, res) => {
  Controllers.userController.updateUser(req, res);
});

// matches DELETE requests to /api/users/(id)
router.delete("/:id", (req, res) => {
  Controllers.userController.deleteUser(req, res);
});

module.exports = router;
