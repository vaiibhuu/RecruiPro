import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("user"));
    setUser(data);
  }, []);

  if (!user) return <h2 className="loading">Loading...</h2>;

  return (
    <div className="dashboard">

      {/* 🔥 Back to Home Button */}
      <button className="homeBtn" onClick={() => navigate("/")}>
        ⬅ Back to Home
      </button>

      {/* Welcome Section */}
      <div className="welcomeCard">
        <h2>Welcome, {user.name} 👋</h2>
        <p>You are logged in as <b>{user.role}</b></p>
      </div>

      {/* Role-based content */}
      <div className="dashboardContent">
        
        {user.role === "student" ? (
          <div className="card">
            <h3>🎯 Student Panel</h3>
            <p>Browse and apply for jobs easily.</p>

            <button
              className="actionBtn"
              onClick={() => navigate("/jobs")}
            >
              View Jobs
            </button>

            <button className="actionBtn secondary">
              My Applications
            </button>
          </div>
        ) : (
          <div className="card">
            <h3>🏢 Recruiter Panel</h3>
            <p>Post jobs and manage applicants.</p>

            <button className="actionBtn">
              Post Job
            </button>

            <button className="actionBtn secondary">
              View Applicants
            </button>
          </div>
        )}

      </div>
    </div>
  );
}

export default Dashboard;