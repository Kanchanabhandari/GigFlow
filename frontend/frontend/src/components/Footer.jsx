export default function Footer() {
  return (
    <footer style={{
      marginTop: "50px",
      padding: "20px",
      textAlign: "center",
      background: "#222",
      color: "#fff"
    }}>
      <p>© {new Date().getFullYear()} GigFlow • All Rights Reserved</p>
    </footer>
  );
}
