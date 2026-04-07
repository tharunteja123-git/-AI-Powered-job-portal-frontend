/*import React from "react";

function RecruiterDashboard() {
  return (
    <div>
      <h2>Recruiter Dashboard</h2>
      <p>Here recruiters can post jobs, view applications, and manage candidates.</p>
    </div>
  );
}

export default RecruiterDashboard;*/

import React, { useEffect, useState } from "react";
import axios from "axios";
import { Bar } from "react-chartjs-2";

export default function RecruiterDashboard() {
  const [analytics, setAnalytics] = useState(null);

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/applications/recruiter_analytics/", {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
    }).then(res => setAnalytics(res.data));
  }, []);

  if (!analytics) return <p>Loading...</p>;

  const chartData = {
    labels: analytics.top_missing_skills,
    datasets: [
      {
        label: "Missing Skills Frequency",
        data: analytics.top_missing_skills_counts,
        backgroundColor: "rgba(75,192,192,0.6)"
      }
    ]
  };

  return (
    <div>
      <h2>Recruiter Analytics</h2>
      <p>Average Score: {analytics.average_score}</p>
      <Bar data={chartData} />
    </div>
  );
}

