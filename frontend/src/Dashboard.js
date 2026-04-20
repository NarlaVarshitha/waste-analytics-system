import React, { useEffect, useState } from "react";
import axios from "axios";
import { io } from "socket.io-client";
import { Bar } from "react-chartjs-2";
import { motion } from "framer-motion";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement);

const socket = io("http://localhost:5000");

function Dashboard() {
  const [reports, setReports] = useState([]);
  const [issueData, setIssueData] = useState([]);

  // 🔥 Fetch Reports
  const fetchReports = async () => {
    const res = await axios.get("http://localhost:5000/api/reports");
    setReports(res.data);
  };

  // 📊 Fetch Chart Data
  const fetchChart = async () => {
    const res = await axios.get("http://localhost:5000/api/analytics/issues");
    setIssueData(res.data);
  };

  useEffect(() => {
    fetchReports();
    fetchChart();

    socket.on("newReport", () => {
      fetchReports();
      fetchChart();
    });

    return () => socket.off("newReport");
  }, []);

  // KPI calculations
  const totalReports = reports.length;

  const todayReports = reports.filter(r =>
    new Date(r.createdAt).toDateString() === new Date().toDateString()
  ).length;

  const chartData = {
    labels: issueData.map(i => i._id),
    datasets: [
      {
        label: "Reports",
        data: issueData.map(i => i.count),
        backgroundColor: "#4CAF50"
      }
    ]
  };

  return (
    <div>

      {/* KPI Cards */}
      <div className="flex">
        <motion.div className="card">Total: {totalReports}</motion.div>
        <motion.div className="card">Today: {todayReports}</motion.div>
        <motion.div className="card">Live Data</motion.div>
        <motion.div className="card">Active System</motion.div>
      </div>

      {/* Chart */}
      <div className="card" style={{ marginTop: "20px" }}>
        <h3>Issue Analytics</h3>
        <Bar data={chartData} />
      </div>
    </div>
  );
}

export default Dashboard;