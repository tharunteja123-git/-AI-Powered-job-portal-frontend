import React, { useEffect, useState } from "react";
import API from "../api";

function JobList() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const { data } = await API.get("/jobs/");
        setJobs(data);
      } catch (err) {
        alert("Failed to load jobs");
      }
    };
    fetchJobs();
  }, []);

  return (
    <div>
      <h2>Available Jobs</h2>
      <ul>
        {jobs.map((job) => (
          <li key={job.id}>
            {job.title} - {job.company}
            <button
  onClick={async () => {
    try {
      const { data } = await API.post("/applications/", {
        job: job.id, // backend expects job ID
      });
      alert(`Application submitted for ${job.title}`);
    } catch (err) {
      alert("Failed to apply");
    }
  }}
>
  Apply
</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default JobList;
