import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";

export default function EditJob() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    description: "",
    budget: ""
  });

  const loadJob = async () => {
    try {
      const res = await api.get(`/jobs/${id}`);
      setForm({
        title: res.data.title,
        description: res.data.description,
        budget: res.data.budget
      });
    } catch (err) {
      alert("Failed to load job");
    }
  };

  useEffect(() => {
    loadJob();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/jobs/${id}`, form);
      alert("Job Updated Successfully!");
      navigate("/dashboard");
    } catch (err) {
      alert("Error updating job");
    }
  };

  return (
    <div style={styles.wrapper}>
      <h2 style={styles.heading}>Edit Job</h2>

      <form style={styles.formCard} onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          style={styles.input}
          required
        />

        <textarea
          name="description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          style={styles.textarea}
          required
        ></textarea>

        <input
          type="number"
          name="budget"
          value={form.budget}
          onChange={(e) => setForm({ ...form, budget: e.target.value })}
          style={styles.input}
          required
        />

        <button type="submit" style={styles.button}>
          Update Job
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
    backgroundColor: "orange",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "16px"
  }
};
