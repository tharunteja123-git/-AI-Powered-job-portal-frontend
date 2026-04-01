import React, { useEffect, useState } from "react";
import API from "../api";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// toast.configure();

function ApplicationList() {
  const [applications, setApplications] = useState([]);
  const [sortOrder, setSortOrder] = useState("desc"); // default: highest score first
  const [filterStatus, setFilterStatus] = useState("All"); // default: show all
  const [filterJob, setFilterJob] = useState("All"); // default: show all jobs
  const [searchTerm, setSearchTerm] = useState(""); // search by candidate/job
  const [page, setPage] = useState(1); // current page
  const [totalPages, setTotalPages] = useState(1); // total pages

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const { data } = await API.get(`/applications/?page=${page}`);
        setApplications(data.results);
        setTotalPages(Math.ceil(data.count / 10)); // assuming 10 per page
      } catch (err) {
        toast.error("Failed to load applications");
      }
    };
    fetchApplications();
  }, [page]);

  // Collect unique job titles for dropdown
  const jobTitles = [...new Set(applications.map(app => app.job.title))];

  // Sorting logic
  const sortedApps = [...applications].sort((a, b) =>
    sortOrder === "desc"
      ? b.match_score - a.match_score
      : a.match_score - b.match_score
  );

  // Filtering logic (status + job + search)
  const filteredApps = sortedApps.filter(app =>
    (filterStatus === "All" ? true : app.status === filterStatus) &&
    (filterJob === "All" ? true : app.job.title === filterJob) &&
    (searchTerm === "" ? true :
      app.candidate.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.job.title.toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  return (
    <div>
      <h2>Applications</h2>

      {/* Search bar */}
      <input
        type="text"
        placeholder="Search by candidate or job..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {/* Sorting controls */}
      <button onClick={() => setSortOrder("desc")}>Sort by Highest Score</button>
      <button onClick={() => setSortOrder("asc")}>Sort by Lowest Score</button>

      {/* Status filtering controls */}
      <button onClick={() => setFilterStatus("All")}>All</button>
      <button onClick={() => setFilterStatus("Pending")}>Pending</button>
      <button onClick={() => setFilterStatus("Accepted")}>Accepted</button>
      <button onClick={() => setFilterStatus("Rejected")}>Rejected</button>

      {/* Job filtering dropdown */}
      <select onChange={(e) => setFilterJob(e.target.value)} value={filterJob}>
        <option value="All">All Jobs</option>
        {jobTitles.map(title => (
          <option key={title} value={title}>{title}</option>
        ))}
      </select>

      <ul>
        {filteredApps.map((app) => (
          <li key={app.id}>
            Candidate: {app.candidate.username} <br/>
            Job: {app.job.title} <br/>
            Resume: <a href={app.candidate.resume_url} target="_blank" rel="noopener noreferrer">View Resume</a> <br/>
            Match Score: {app.match_score}% <br/>
            Status: {app.status} <br/>
            <button onClick={async () => {
              await API.patch(`/applications/${app.id}/`, { status: "Accepted" });
              toast.success("Application marked as Accepted!");
            }}>Accept</button>
            <button onClick={async () => {
              await API.patch(`/applications/${app.id}/`, { status: "Rejected" });
              toast.error("Application marked as Rejected!");
            }}>Reject</button>
          </li>
        ))}
      </ul>

      {/* Pagination controls */}
      <div>
        <button disabled={page === 1} onClick={() => setPage(page - 1)}>Previous</button>
        <span> Page {page} of {totalPages} </span>
        <button disabled={page === totalPages} onClick={() => setPage(page + 1)}>Next</button>
      </div>
    </div>
  );
}

export default ApplicationList;
