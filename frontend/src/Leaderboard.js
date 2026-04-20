import React, { useEffect, useState } from "react";
import axios from "axios";

function Leaderboard() {
  const [users, setUsers] = useState([]);

  const fetchLeaderboard = async () => {
    const res = await axios.get("http://localhost:5000/api/leaderboard");
    setUsers(res.data);
  };

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  return (
    <div className="card">
      <h3>Top Contributors</h3>

      {users.map((user, index) => (
        <div key={user._id} style={styles.row}>
          <span style={styles.rank}>
            {index === 0 ? "🥇" : index === 1 ? "🥈" : "🥉"}
          </span>

          <div>
            <strong>{user.name}</strong>
            <p style={{ margin: 0 }}>{user.points} pts</p>
          </div>
        </div>
      ))}
    </div>
  );
}

const styles = {
  row: {
    display: "flex",
    alignItems: "center",
    marginBottom: "10px"
  },
  rank: {
    fontSize: "20px",
    marginRight: "10px"
  }
};

export default Leaderboard;