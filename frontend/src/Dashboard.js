import React, { useEffect, useState } from "react";
import axios from "axios";
import { io } from "socket.io-client";
import { Bar } from "react-chartjs-2";
import { motion } from "framer-motion";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
} from "chart.js";
ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);
const socket = io("http://localhost:5000");
function Dashboard() {
  const [reports, setReports] = useState([]);
  const [issueData, setIssueData] = useState([]);
  const [locationData, setLocationData] = useState([]);
  const fetchReports = async () => {
    const res = await axios.get("http://localhost:5000/api/reports");
    setReports(res.data);
  };
  const fetchIssueData = async () => {
    const res = await axios.get("http://localhost:5000/api/analytics/issues");
    setIssueData(res.data);
  };
  const fetchLocationData = async () => {
    const res = await axios.get("http://localhost:5000/api/analytics/locations");
    setLocationData(res.data);
  };
  useEffect(() => {
    fetchReports();
    fetchIssueData();
    fetchLocationData();
    socket.on("newReport", () => {
      fetchReports();
      fetchIssueData();
      fetchLocationData();
    });
    return () => socket.off("newReport");
  }, []);
  const totalReports = reports.length;
  const todayReports = reports.filter(
    (r) =>
      new Date(r.createdAt).toDateString() ===
      new Date().toDateString()
  ).length;
  const topIssue =
    issueData.length > 0
      ? issueData.reduce((a, b) => (a.count > b.count ? a : b))._id
      : "N/A";
  const topLocation =
    locationData.length > 0
      ? locationData.reduce((a, b) => (a.count > b.count ? a : b))._id
      : "N/A";
  const issueChartData = {
    labels: issueData.map((i) => i._id),
    datasets: [
      {
        label: "Issues",
        data: issueData.map((i) => i.count),
        backgroundColor: "#4CAF50"
      }
    ]
  };
  const locationChartData = {
    labels: locationData.map((i) => i._id),
    datasets: [
      {
        label: "Locations",
        data: locationData.map((i) => i.count),
        backgroundColor: "#2196F3"
      }
    ]
  };
  return (
    <div>
            <div style={{ display: "flex", gap: "15px" }}>
        <motion.div className="card" style={styles.card1}>
          <h4>Total Reports</h4>
          <h2>{totalReports}</h2>
        </motion.div>

        <motion.div className="card" style={styles.card2}>
          <h4>Today</h4>
          <h2>{todayReports}</h2>
        </motion.div>

        <motion.div className="card" style={styles.card3}>
          <h4>Top Issue</h4>
          <h2>{topIssue}</h2>
        </motion.div>

        <motion.div className="card" style={styles.card4}>
          <h4>Top Location</h4>
          <h2>{topLocation}</h2>
        </motion.div>
      </div>
      <div className="card" style={{ marginTop: "20px" }}>
        <h3>Issue Analytics</h3>
        <p style={{ color: "gray" }}>
          Distribution of resource wastage issues
        </p>
        <div style={{ height: "300px" }}>
          <Bar data={issueChartData} options={{ maintainAspectRatio: false }} />
        </div>
      </div>

      {/* 📍 LOCATION CHART */}
      <div className="card" style={{ marginTop: "20px" }}>
        <h3>Location Analytics</h3>
        <p style={{ color: "gray" }}>
          Reports based on campus locations
        </p>

        <div style={{ height: "300px" }}>
          <Bar data={locationChartData} options={{ maintainAspectRatio: false }} />
        </div>
      </div>

      {/* ⚡ LIVE ACTIVITY */}
      <div className="card" style={{ marginTop: "20px" }}>
        <h3>Live Activity</h3>

        {reports.slice(0, 6).map((r, i) => (
          <p key={i}>
            ⚡ {r.issueType} reported at {r.location}
          </p>
        ))}
      </div>

      {/* 🧠 INSIGHTS */}
      <div className="card" style={{ marginTop: "20px" }}>
        <h3>Action Insights</h3>

        <ul>
          <li>⚡ {topIssue} is the most reported issue</li>
          <li>🏢 {topLocation} has highest wastage</li>
          <li>📈 Activity increasing in recent days</li>
        </ul>
      </div>

    </div>
  );
}
const styles = {
  card1: {
    background: "linear-gradient(135deg,#667eea,#764ba2)",
    color: "white",
    flex: 1
  },
  card2: {
    background: "linear-gradient(135deg,#43cea2,#185a9d)",
    color: "white",
    flex: 1
  },
  card3: {
    background: "linear-gradient(135deg,#f7971e,#ffd200)",
    color: "white",
    flex: 1
  },
  card4: {
    background: "linear-gradient(135deg,#ff6a00,#ee0979)",
    color: "white",
    flex: 1
  }
};
export default Dashboard;