const router = require("express").Router();
const auth = require("../middleware/authMiddleware");

const {
  addSavings,
  getSavings
} = require("../controllers/savingsController");

router.post("/", auth, addSavings);
router.get("/", auth, getSavings);

module.exports = router;
