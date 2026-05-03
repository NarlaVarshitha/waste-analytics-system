import React from "react";
import "./styles.css";
function Layout({ children }) {
  return (
    <div style={{ display: "flex" }}>
      <div className="sidebar">
        <h2>Waste Management System</h2>
        <p>Dashboard</p>
        <p>Reports</p>
        <p>Analytics</p>
      </div>

      <div className="main">
        <div className="header">
          <h2>Smart Waste Management System</h2>
        </div>

        {children}
      </div>
    </div>
  );
}

export default Layout;