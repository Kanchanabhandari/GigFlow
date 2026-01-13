import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div style={styles.wrapper}>
      <h1 style={styles.title}>404</h1>
      <p style={styles.text}>Oops! The page you're looking for does not exist.</p>

      <Link to="/" style={styles.button}>
        Go Back Home
      </Link>
    </div>
  );
}

const styles = {
  wrapper: {
    textAlign: "center",
    paddingTop: "80px",
  },
  title: {
    fontSize: "80px",
    marginBottom: "10px",
  },
  text: {
    fontSize: "20px",
  },
  button: {
    marginTop: "20px",
    display: "inline-block",
    padding: "10px 20px",
    background: "#000",
    color: "#fff",
    textDecoration: "none",
    borderRadius: "6px",
    fontSize: "18px",
  },
};
