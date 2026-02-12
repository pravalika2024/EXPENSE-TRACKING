const Budget = require("../models/Budget");

exports.setBudget = async (req, res) => {
  const { totalBudget } = req.body;
  const month = new Date().getMonth() + 1;
  const year = new Date().getFullYear();

  let budget = await Budget.findOne({ userId: req.user, month, year });

  if (budget) {
    budget.totalBudget = totalBudget;
    await budget.save();
  } else {
    budget = await Budget.create({ userId: req.user, totalBudget, month, year });
  }

  res.json(budget);
};

exports.getCurrentBudget = async (req, res) => {
  const month = new Date().getMonth() + 1;
  const year = new Date().getFullYear();
  const budget = await Budget.findOne({ userId: req.user, month, year });
  res.json(budget || { totalBudget: 0 });
};
exports.checkCurrentBudget = async (req, res) => {
  const month = new Date().getMonth() + 1;
  const year = new Date().getFullYear();

  const budget = await Budget.findOne({
    userId: req.user,
    month,
    year,
  });

  res.json({ exists: !!budget });
};
