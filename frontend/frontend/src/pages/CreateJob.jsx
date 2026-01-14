import { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

export default function CreateJob() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "",
    description: "",
    budget: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/jobs/create", form, 
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`
          }
        });
      alert("Job Posted Successfully!");
      navigate("/dashboard");
    } catch (err) {
      alert("Error posting job");
    }
  };

  return (
    <div style={styles.wrapper}>
      <h2 style={styles.heading}>Post a New Job</h2>

      <form style={styles.formCard} onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          placeholder="Job Title"
          value={form.title}
          onChange={handleChange}
          required
          style={styles.input}
        />

        <textarea
          name="description"
          placeholder="Job Description"
          value={form.description}
          onChange={handleChange}
          required
          style={styles.textarea}
        ></textarea>

        <input
          type="number"
          name="budget"
          placeholder="Budget (₹)"
          value={form.budget}
          onChange={handleChange}
          required
          style={styles.input}
        />

        <button type="submit" style={styles.button}>
          Create Job
        </button>
      </form>
    </div>
  );
}

const styles = {
  wrapper: {
    width: "450px",
    margin: "40px auto",
    textAlign: "center",
  },
  heading: {
    marginBottom: "20px"
  },
  formCard: {
    background: "#fff",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    display: "flex",
    flexDirection: "column",
    gap: "15px"
  },
  input: {
    padding: "12px",
    border: "1px solid #ddd",
    borderRadius: "6px",
    fontSize: "16px"
  },
  textarea: {
    padding: "12px",
    border: "1px solid #ddd",
    borderRadius: "6px",
    fontSize: "16px",
    height: "120px",
    resize: "vertical"
  },
  button: {
    padding: "12px",
    backgroundColor: "#000",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "16px"
  }
};
