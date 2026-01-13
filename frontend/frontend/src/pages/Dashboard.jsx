import { useEffect, useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  const fetchJobs = async () => {
    try {
      const res = await api.get("/jobs");
      setJobs(res.data.jobs); // IMPORTANT FIX
    } catch (err) {
      console.error("Error fetching jobs:", err);
      setJobs([]);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const deleteJob = async (id) => {
    if (!window.confirm("Are you sure you want to delete this job?")) return;

    try {
      await api.delete(`/jobs/${id}`);
      alert("Job deleted successfully!");
      fetchJobs();
    } catch (err) {
      console.error("Error deleting job:", err);
      alert("Failed to delete job");
    }
  };

  return (
    <div style={{ width: "900px", margin: "40px auto" }}>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "20px"
        }}
      >
        <h2>All Jobs</h2>

        <a
          href="/create-job"
          style={{
            padding: "8px 15px",
            background: "#000",
            color: "#fff",
            textDecoration: "none",
            borderRadius: "6px"
          }}
        >
          + Create Job
        </a>
      </div>

      <input
        type="text"
        placeholder="Search jobs..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          width: "100%",
          padding: "10px",
          borderRadius: "6px",
          border: "1px solid #ddd",
          marginBottom: "20px",
          fontSize: "16px"
         }}
      />

      {jobs.length === 0 ? (
        <p>No jobs posted yet.</p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: "20px",
          }}
        >
          {jobs
            .filter(job =>
              job.title.toLowerCase().includes(search.toLowerCase()) ||
              job.description.toLowerCase().includes(search.toLowerCase())
            )
            .map((job) => (

            <div
              key={job._id}
              style={{
                border: "1px solid #eee",
                borderRadius: "10px",
                padding: "20px",
                background: "#fff",
                boxShadow: "0 4px 10px rgba(0,0,0,0.8)",
                transition: "0.3s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.03)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
            >
              <h3>{job.title}</h3>
              <p>{job.description}</p>
              <p><strong>Budget:</strong> ₹{job.budget}</p>

              <button 
                style={{
                  border: "none",
                  borderRadius: "5px",
                  padding: "8px 15px",
                  background: "#007bff",
                  color: "white",
                  cursor: "pointer",
                  marginRight: "8px"
               }}
               onClick={() => navigate(`/job/${job._id}`)}>
                View Details
              </button>

              <button
                style={{
                  marginRight: "8px",
                  padding: "8px 15px",
                  background: "orange",
                  border: "none",
                  borderRadius: "5px",
                  color: "#fff",
                  cursor: "pointer"
                }}
                onClick={() => navigate(`/edit-job/${job._id}`)}
              >
                Edit
              </button>

              <button
                style={{
                  padding: "8px 15px",
                  background: "red",
                  border: "none",
                  borderRadius: "5px",
                  color: "#fff",
                  cursor: "pointer"
                }}
                onClick={() => deleteJob(job._id)}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

