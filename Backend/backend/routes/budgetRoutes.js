const router = require("express").Router();
const protect = require("../middleware/authMiddleware");

const {
  setBudget,
  getCurrentBudget,
  checkCurrentBudget
} = require("../controllers/budgetController");

// Save or update budget
router.post("/", protect, setBudget);

// Get current month budget
router.get("/current", protect, getCurrentBudget);

// Check if budget exists
router.get("/check", protect, checkCurrentBudget);

module.exports = router;
