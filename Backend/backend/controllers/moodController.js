const Mood = require("../models/Mood");

exports.addMood = async (req, res) => {
  const mood = await Mood.create({ ...req.body, userId: req.user });
  res.json(mood);
};

exports.getMoods = async (req, res) => {
  const moods = await Mood.find({ userId: req.user });
  res.json(moods);
};
