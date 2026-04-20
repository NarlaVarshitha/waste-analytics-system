import React from "react";
import Layout from "./Layout";
import Dashboard from "./Dashboard";
import Leaderboard from "./Leaderboard";

function App() {
  return (
    <Layout>
      <div className="grid">
        <div style={{ flex: 2 }}>
          <Dashboard />
        </div>

        <div style={{ flex: 1 }}>
          <Leaderboard />
        </div>
      </div>
    </Layout>
  );
}

export default App;