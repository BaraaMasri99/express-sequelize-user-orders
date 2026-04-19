const express = require("express");
const orderController = require("../controllers/orderController");
const validateId = require("../middleware/validateId");

const router = express.Router();

router.post("/", orderController.createOrder);
router.get("/", orderController.getAllOrders);
router.get("/:id", validateId(), orderController.getOrderById);
router.put("/:id", validateId(), orderController.updateOrder);
router.delete("/:id", validateId(), orderController.deleteOrder);

module.exports = router;
