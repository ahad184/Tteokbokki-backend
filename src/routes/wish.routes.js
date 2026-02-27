const router = require("express").Router();
const auth = require("../middlewares/auth.middleware");
const controller = require("../controllers/wish.controller");

router.post("/", auth, controller.addToWishlist);
router.get("/", auth, controller.getWishlist);
router.delete("/:id", auth, controller.removeFromWishlist);

module.exports = router;
