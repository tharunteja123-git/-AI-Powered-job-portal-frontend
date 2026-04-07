import React, { useState, useEffect } from "react";
import axios from "axios";

function CandidateDashboard() {
  const [resumeFile, setResumeFile] = useState(null);
  const [fitScore, setFitScore] = useState(null);
  const [applications, setApplications] = useState([]);

  // Upload resume
  const handleResumeUpload = async () => {
    if (!resumeFile) return;
    const formData = new FormData();
    formData.append("file", resumeFile);

    const res = await axios.post("http://127.0.0.1:8000/resumes/", formData, {
      headers: { 
        Authorization: `Bearer ${localStorage.getItem("token")}`,
        "Content-Type": "multipart/form-data"
      }
    });
    alert("Resume uploaded successfully!");
  };

  // Check fit score for a given resume + job
  const checkFitScore = async (resumeId, jobId) => {
    const res = await axios.get(
      `http://127.0.0.1:8000/resumes/${resumeId}/score/?job_id=${jobId}`,
      { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
    );
    setFitScore(res.data);
  };

  // Load application history
  useEffect(() => {
    axios.get("http://127.0.0.1:8000/applications/history/", {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
    }).then(res => setApplications(res.data));
  }, []);

  return (
    <div>
      <h2>Candidate Dashboard</h2>

      {/* Resume Upload */}
      <div>
        <h3>Upload Resume</h3>
        <input type="file" onChange={(e) => setResumeFile(e.target.files[0])} />
        <button onClick={handleResumeUpload}>Upload</button>
      </div>

      {/* Fit Score Viewer */}
      <div>
        <h3>Check Fit Score</h3>
        <button onClick={() => checkFitScore(1, 1)}>Check for Resume #1 vs Job #1</button>
        {fitScore && (
          <div>
            <p>Fit Score: {fitScore.fit_score}</p>
            <p>Missing Skills: {fitScore.missing_skills.join(", ")}</p>
            <p>Recommendations: {fitScore.recommendations.join(", ")}</p>
          </div>
        )}
      </div>

      {/* Application History */}
      <div>
        <h3>Application History</h3>
        <ul>
          {applications.map(app => (
            <li key={app.id}>
              Job: {app.job_title} | Score: {app.fit_score} | Status: {app.status}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default CandidateDashboard;


