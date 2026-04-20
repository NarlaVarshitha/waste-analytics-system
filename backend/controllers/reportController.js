const Report = require("../models/Report");
const User = require("../models/User");

// Create Report
exports.createReport = async (req, res) => {
  try {
    const { location, issueType, description } = req.body;

    const report = new Report({
      userId: req.user.id,
      location,
      issueType,
      description
    });

    await report.save();

    // Update points
    const user = await User.findById(req.user.id);
    user.points = (user.points || 0) + 10;
    await user.save();

    // 🔥 Real-time emit
    const io = req.app.get("io");
    io.emit("newReport");

    res.status(201).json({ message: "Report created", report });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error creating report" });
  }
};

// Get Reports
exports.getReports = async (req, res) => {
  try {
    const reports = await Report.find();
    res.json(reports);
  } catch (error) {
    res.status(500).json(error);
  }
};