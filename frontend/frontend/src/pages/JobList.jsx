import { useEffect, useState } from "react";
import api from "../services/api";
import toast from "react-hot-toast";

export default function JobList() {
  const [jobs, setJobs] = useState([]);

  const fetchJobs = async () => {
    try {
      const res = await api.get("/jobs");
      setJobs(res.data.jobs); // ✔ FIXED
    } catch (error) {
      toast.error("Failed to load jobs");
      setJobs([]); // fallback to empty array
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  return (
    <div style={{ padding: "30px" }}>
      <h2>All Jobs</h2>

      {jobs.length === 0 && <p>No jobs found</p>}

      {jobs.map((job) => (
        <div key={job._id} style={styles.card}>
          <h3>{job.title}</h3>
          <p>{job.description}</p>
          <p><b>Budget:</b> ₹{job.budget}</p>
          <p><b>Posted By:</b> {job.createdBy?.name}</p>
        </div>
      ))}
    </div>
  );
}

const styles = {
  card: {
    background: "#f2f2f2",
    padding: "15px",
    borderRadius: "8px",
    marginBottom: "15px",
  }
};
