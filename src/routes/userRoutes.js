const express = require("express");
const userController = require("../controllers/userController");
const validateId = require("../middleware/validateId");

const router = express.Router();

router.post("/", userController.createUser);
router.get("/", userController.getAllUsers);
router.get("/:id", validateId(), userController.getUserById);
router.put("/:id", validateId(), userController.updateUser);
router.delete("/:id", validateId(), userController.deleteUser);

module.exports = router;
