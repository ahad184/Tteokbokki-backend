const router = require("express").Router();
const auth = require("../middlewares/auth.middleware");
const controller = require("../controllers/cart.controller");

router.get("/", auth, controller.getCart);
router.post("/", auth, controller.addToCart);
router.put("/:id", auth, controller.updateQuantity);
router.delete("/:id", auth, controller.removeFromCart);
router.delete("/", auth, controller.clearCart);

module.exports = router;
