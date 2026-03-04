const router = require("express").Router();
const auth = require("../middlewares/auth.middleware");
const controller = require("../controllers/cart.controller");

router.get("/", auth, controller.getCart);
router.post("/", auth, controller.addToCart);
router.put("/:id", auth, controller.updateQuantity);
router.delete("/clear", auth, controller.clearCart);
router.delete("/:id", auth, controller.removeFromCart);

module.exports = router;
