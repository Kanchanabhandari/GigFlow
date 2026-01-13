import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import toast from "react-hot-toast";
import { useEffect, useState } from "react";

export default function Navbar() {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Runs when login/logout happens
  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  });

  const handleLogout = async () => {
    try {
      await api.post("/auth/logout");
      localStorage.removeItem("token");
      toast.success("Logged out!");

      setIsLoggedIn(false); // update navbar state
      navigate("/login");
    } catch (error) {
      toast.error("Logout failed");
    }
  };

  return (
    <nav style={styles.nav}>
      <div style={styles.left}>
        <h2>GigFlow</h2>
      </div>

      <div style={styles.right}>
        <Link style={styles.link} to="/">Home</Link>

        {!isLoggedIn ? (
          <>
            <Link style={styles.link} to="/login">Login</Link>
            <Link style={styles.link} to="/register">Register</Link>
          </>
        ) : (
          <>
            <Link style={styles.link} to="/dashboard">Dashboard</Link>
            <Link style={styles.link} to="/create-job">Create Job</Link>
            <Link style={styles.link} to="/jobs">All Jobs</Link>

            <button 
              style={styles.button}
              onClick={handleLogout}
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    padding: "15px 40px",
    background: "#222",
    color: "#fff"
  },
  left: {
    fontSize: "22px",
    fontWeight: "bold",
  },
  right: {
    display: "flex",
    gap: "20px",
    alignItems: "center",
  },
  link: {
    color: "white",
    textDecoration: "none",
    fontSize: "18px",
  },
  button: {
    background: "crimson",
    border: "none",
    padding: "6px 12px",
    color: "white",
    cursor: "pointer",
    fontSize: "16px",
    borderRadius: "4px"
  }
};
