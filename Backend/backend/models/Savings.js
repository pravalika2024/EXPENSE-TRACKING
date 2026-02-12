const mongoose = require("mongoose");

const savingsSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  amount: Number,
  source: String,
  note: String,
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Savings", savingsSchema);
