const express = require("express");
const router = express.Router();

const {
  getIssueStats,
  getLocationStats
} = require("../controllers/analyticsController");

router.get("/issues", getIssueStats);
router.get("/locations", getLocationStats);

module.exports = router;