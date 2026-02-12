const Budget = require("../models/Budget");
const Expense = require("../models/Expense");
const Savings = require("../models/Savings");

exports.getSummary = async (req, res) => {
  try {
   const month = req.query.month
  ? Number(req.query.month)
  : new Date().getMonth() + 1;
  
  const year = new Date().getFullYear();
    const budget = await Budget.findOne({
      userId: req.user,
      month,
      year,
    });

    const expenses = await Expense.find({ userId: req.user });
    const savings = await Savings.find({ userId: req.user });

    const totalBudget = budget ? budget.totalBudget : 0;
    const totalSpent = expenses.reduce((sum, e) => sum + e.amount, 0);
    const totalSaved = savings.reduce((sum, s) => sum + s.amount, 0);
    const remaining = totalBudget - totalSpent;

    // 🔹 CATEGORY TOTALS (IMPORTANT — must be inside function)
    let categoryTotals = {};

    expenses.forEach((e) => {
      categoryTotals[e.category] =
        (categoryTotals[e.category] || 0) + e.amount;
    });

    const categoryData = Object.keys(categoryTotals).map((cat) => ({
      name: cat,
      value: categoryTotals[cat],
    }));

    // 🔹 SMART ADVISOR RULES
    let advice = [];

    if (totalBudget > 0 && totalSpent > totalBudget * 0.75) {
      advice.push("⚠️ You are spending too fast this month");
    }

    if (categoryTotals["Shopping"] > totalSpent * 0.4) {
      advice.push("🛍 High spending on Shopping category");
    }

    if (categoryTotals["Food"] > totalSpent * 0.5) {
      advice.push("🍔 Food expenses are unusually high");
    }

    if (totalSpent < totalBudget * 0.4) {
      advice.push("👍 Great job managing your finances");
    }

    res.json({
      totalBudget,
      totalSpent,
      totalSaved,
      remaining,
      advice,
      categoryData,
    });

  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};
