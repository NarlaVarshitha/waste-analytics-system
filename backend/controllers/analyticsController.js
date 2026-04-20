const Report = require("../models/Report");

// Issue Stats
exports.getIssueStats = async (req, res) => {
  try {
    const data = await Report.aggregate([
      { $group: { _id: "$issueType", count: { $sum: 1 } } }
    ]);
    res.json(data);
  } catch (error) {
    res.status(500).json(error);
  }
};

// Location Stats
exports.getLocationStats = async (req, res) => {
  try {
    const data = await Report.aggregate([
      { $group: { _id: "$location", count: { $sum: 1 } } }
    ]);
    res.json(data);
  } catch (error) {
    res.status(500).json(error);
  }
};