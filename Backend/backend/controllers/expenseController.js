const Expense = require("../models/Expense");

exports.addExpense = async (req, res) => {
  const expense = await Expense.create({
    ...req.body,
    userId: req.user
  });
  res.json(expense);
};

exports.getExpenses = async (req, res) => {
  const month = Number(req.query.month);
  const year = new Date().getFullYear();

  const expenses = await Expense.find({
    userId: req.user,
    date: {
      $gte: new Date(year, month - 1, 1),
      $lt: new Date(year, month, 1),
    },
  });

  res.json(expenses);
};

exports.deleteExpense = async (req, res) => {
  await Expense.findByIdAndDelete(req.params.id);
  res.json({ message: "Expense deleted" });
};
