const Savings = require("../models/Savings");


// ================= ADD SAVINGS =================
exports.addSavings = async (req, res) => {
  try {
    const { amount, source, note } = req.body;

    const newSavings = new Savings({
      userId: req.user.id,
      amount,
      source,
      note,
      date: new Date() // ALWAYS store valid date
    });

    await newSavings.save();

    res.json({ msg: "Savings added successfully" });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};



// ================= GET SAVINGS BY MONTH =================
exports.getSavings = async (req, res) => {
  try {
    const userId = req.user.id;
    const month = Number(req.query.month) || (new Date().getMonth() + 1);
    const year = new Date().getFullYear();

    // Create safe date range
    const startDate = new Date(year, month - 1, 1);
    const endDate = new Date(year, month, 1);

    const savings = await Savings.find({
      userId,
      date: { $gte: startDate, $lt: endDate }
    }).sort({ date: -1 });

    res.json(savings);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};
