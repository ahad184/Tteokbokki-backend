const router = require("express").Router();
const auth = require("../middlewares/auth.middleware");
const controller = require("../controllers/order.controller");

router.post("/", auth, controller.createOrder);
router.get("/my-orders", auth, controller.getMyOrders);

module.exports = router;
