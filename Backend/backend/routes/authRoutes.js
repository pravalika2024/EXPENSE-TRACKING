const router = require("express").Router();
const protect = require("../middleware/authMiddleware");

const {
  signup,
  login,
  getMe,
  updateProfile,
} = require("../controllers/authController");

router.post("/signup", signup);
router.post("/login", login);
router.get("/me", protect, getMe);
router.put("/profile", protect, updateProfile);

module.exports = router;
