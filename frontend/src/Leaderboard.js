import React, { useEffect, useState } from "react";
import axios from "axios";
function Leaderboard() {
  const [leaders, setLeaders] = useState([]);
  useEffect(() => {
    axios.get("http://localhost:5000/api/leaderboard")
      .then((res) => {
        console.log(res.data); 
        setLeaders(res.data); 
      })
      .catch((err) => console.log(err));
  }, []);
  return (
    <div style={{
      background: "#fff",
      padding: "20px",
      borderRadius: "12px",
      boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
    }}>
      <h3>🏆 Top Contributors</h3>
      {leaders.map((user, index) => (
        <div key={user._id} style={{
          display: "flex",
          justifyContent: "space-between",
          padding: "10px 0",
          borderBottom: "1px solid #eee"
        }}>
          <div>
            {index === 0 && "🥇 "}
            {index === 1 && "🥈 "}
            {index === 2 && "🥉 "}
            {user.name}
          </div>

          <div>{user.points}</div>
        </div>
      ))}
    </div>
  );
}
export default Leaderboard;