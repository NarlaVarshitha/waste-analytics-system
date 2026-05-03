const Report = require("../models/Report");
exports.getIssueStats = async (req, res) => {
  try {
    const data = await Report.aggregate([
      { $group: { _id: "$issueType", count: { $sum: 1 } } }
    ]);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
exports.getLocationStats = async (req, res) => {
  try {
    const data = await Report.aggregate([
      { $group: { _id: "$location", count: { $sum: 1 } } }
    ]);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};