const express = require("express");
const router = express.Router();

const {
  createReport,
  getReports
} = require("../controllers/reportController");

const authMiddleware = require("../middleware/authMiddleware");

router.post("/", authMiddleware, createReport);
router.get("/", getReports);

module.exports = router;