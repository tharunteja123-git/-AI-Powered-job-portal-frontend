import React, { useEffect, useState } from "react";
import API from "../api";
import { Bar, Pie } from "react-chartjs-2";

function RecruiterAnalytics() {
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const { data } = await API.get("/applications/");
        setApplications(data);
      } catch (err) {
        alert("Failed to load analytics");
      }
    };
    fetchApplications();
  }, []);

  // Applications per job
  const jobCounts = applications.reduce((acc, app) => {
    acc[app.job.title] = (acc[app.job.title] || 0) + 1;
    return acc;
  }, {});

  const statusCounts = applications.reduce((acc, app) => {
    acc[app.status] = (acc[app.status] || 0) + 1;
    return acc;
  }, {});

  return (
    <div>
      <h2>Recruiter Analytics</h2>
      <Bar
        data={{
          labels: Object.keys(jobCounts),
          datasets: [{ label: "Applications per Job", data: Object.values(jobCounts) }]
        }}
      />
      <Pie
        data={{
          labels: Object.keys(statusCounts),
          datasets: [{ label: "Status Breakdown", data: Object.values(statusCounts) }]
        }}
      />
    </div>
  );
}

export default RecruiterAnalytics;
