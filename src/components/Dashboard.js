import React, { useEffect, useState } from "react";
import API from "../api";
import JobList from "./JobList";
import ResumeUpload from "./ResumeUpload";
import PostJob from "./PostJob";
import ApplicationList from "./ApplicationList";
import MyApplications from "./MyApplications";

function Dashboard() {
  const [profile, setProfile] = useState(null);
  const role = localStorage.getItem("role");

  <div>
      <h1>{role === "recruiter" ? "Recruiter Dashboard" : "Candidate Dashboard"}Candidate Dashboard</h1>
      {role === "recruiter" ? <PostJob /> : <>

      <>
          <PostJob />
          <ApplicationList />
        </>
      ) : (
        <></>
      <JobList />
      <ResumeUpload />
      <MyApplications />
       </>}
    </div>

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const { data } = await API.get("/auth/profile/");
        setProfile(data);
      } catch (err) {
        alert("Not authorized. Please login.");
      }
    };
    fetchProfile();
  }, []);

  if (!profile) return <p>Loading...</p>;

  return (
    <div>
      <h2>Welcome, {profile.username}</h2>
      <p>Role: {profile.role}</p>
      <p>Email: {profile.email}</p>
    </div>
  );
}

export default Dashboard;
