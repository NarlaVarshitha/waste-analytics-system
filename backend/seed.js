console.log("🚀 RUNNING SEED FILE...");
const mongoose = require("mongoose");
require("dotenv").config();
const User = require("./models/User");
const Report = require("./models/Report");
mongoose.connect(process.env.MONGO_URI);
const usersData = [
  { name: "Sreeja", email: "sreeja@gmail.com", password: "123456", points: 0 },
  { name: "Tanmai", email: "tanmai@gmail.com", password: "123456", points: 0 },
  { name: "Kushali", email: "kushali@gmail.com", password: "123456", points: 0 },
  { name: "Krushitha", email: "krushitha@gmail.com", password: "123456", points: 0 },
  { name: "Varshitha", email: "varshitha@gmail.com", password: "123456", points: 0 }
];
const issueTypes = [
  "Electricity",
  "Water Leakage",
  "Lights Left On",
  "Fan Running",
  "AC Misuse"
];
const locations = [
  "Block A - Room 101",
  "Block A - Room 102",
  "Block B - Lab 1",
  "Library - 2nd Floor",
  "Canteen Area",
  "Hostel Wing A",
  "Hostel Wing B"
];
const descriptions = [
  "Device left running in empty room",
  "Water leaking continuously",
  "Lights not turned off",
  "Fan running unnecessarily",
  "AC left on overnight"
];
const seedData = async () => {
  try {
    console.log("🔄 Clearing old data...");
    await User.deleteMany();
    await Report.deleteMany();
    console.log("👤 Creating users...");
    const users = await User.insertMany(usersData);
    let reports = [];
    console.log("📊 Generating reports...");
    for (let i = 0; i < 100; i++) {
      const randomUser = users[Math.floor(Math.random() * users.length)];
      reports.push({
        userId: randomUser._id,
        issueType: issueTypes[Math.floor(Math.random() * issueTypes.length)],
        location: locations[Math.floor(Math.random() * locations.length)],
        description: descriptions[Math.floor(Math.random() * descriptions.length)],
        createdAt: new Date(
          Date.now() - Math.random() * 10 * 24 * 60 * 60 * 1000
        )
      });
      randomUser.points += 10;
    }
    for (let user of users) {
      await User.findByIdAndUpdate(user._id, { points: user.points });
    }
    await Report.insertMany(reports);
    console.log("🔥 SUCCESS: Multi-user dataset created!");
    process.exit();
  } catch (err) {
    console.error("❌ ERROR:", err);
    process.exit(1);
  }
};
seedData();