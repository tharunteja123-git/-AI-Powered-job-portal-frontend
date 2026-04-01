import React, { useEffect, useState } from "react";
import API from "../api";

function MyApplications() {
  const [apps, setApps] = useState([]);

  useEffect(() => {
    const fetchApps = async () => {
      try {
        const { data } = await API.get("/applications/mine/");
        setApps(data);
      } catch (err) {
        alert("Failed to load applications");
      }
    };
    fetchApps();
  }, []);

  return (
    <div>
      <h2>My Applications</h2>
      <ul>
        {apps.map((app) => (
          <li key={app.id}>
            Job: {app.job.title} <br/>
            Status: {app.status} <br/>
            Match Score: {app.match_score}%
          </li>
        ))}
      </ul>
    </div>
  );
}

export default MyApplications;
