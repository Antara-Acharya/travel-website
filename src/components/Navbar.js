import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "15px 40px",
        background: "white",
        boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
      {/* Logo */}
      <h2 style={{ color: "#0d6efd", margin: 0 }}>🌍 Travel</h2>

      {/* Links */}
      <div>
        <Link style={linkStyle} to="/">Home</Link>
        <Link style={linkStyle} to="/destinations">Destinations</Link>
        <Link style={linkStyle} to="/favorites">Favorites</Link>
        <Link style={linkStyle} to="/about">About</Link>
      </div>
    </div>
  );
}

const linkStyle = {
  margin: "0 15px",
  textDecoration: "none",
  color: "#333",
  fontWeight: "500",
  fontSize: "16px",
  transition: "0.3s",
};

export default Navbar;