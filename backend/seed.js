const mongoose = require("mongoose");
require("dotenv").config();

const Report = require("./models/Report");
const User = require("./models/User");

mongoose.connect(process.env.MONGO_URI);

const issueTypes = ["Electricity", "Water", "Lights", "Fan"];
const locations = ["Block A", "Block B", "Lab 1", "Library", "Canteen"];

const seedData = async () => {
  try {
    await Report.deleteMany();

    const user = await User.findOne();

    let reports = [];

    for (let i = 0; i < 30; i++) {
      reports.push({
        userId: user._id,
        issueType: issueTypes[Math.floor(Math.random() * issueTypes.length)],
        location: locations[Math.floor(Math.random() * locations.length)],
        description: "Auto-generated report",
        createdAt: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000)
      });
    }

    await Report.insertMany(reports);

    console.log("🔥 Dummy data added");
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedData();