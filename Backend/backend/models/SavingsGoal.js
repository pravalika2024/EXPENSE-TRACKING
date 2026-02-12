const mongoose = require("mongoose");

const savingsGoalSchema = new mongoose.Schema({
  userId: mongoose.Schema.Types.ObjectId,
  targetAmount: Number
});

module.exports =
  mongoose.models.SavingsGoal ||
  mongoose.model("SavingsGoal", savingsGoalSchema);
