import { Link } from "react-router-dom";

function Home() {
  return (
    <div
      style={{
        height: "90vh",
        backgroundImage:
          "url('https://images.unsplash.com/photo-1501785888041-af3ef285b470')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        color: "white",
        textAlign: "center",
      }}
    >
      <h1 style={{ fontSize: "50px" }}>🌍 Explore the World</h1>
      <p style={{ fontSize: "20px" }}>
        Discover amazing places at best prices
      </p>

      <Link
        to="/destinations"
        style={{
          marginTop: "20px",
          padding: "12px 25px",
          background: "#0d6efd",
          color: "white",
          textDecoration: "none",
          borderRadius: "8px",
          fontSize: "18px",
        }}
      >
        Explore Destinations
      </Link>
    </div>
  );
}

export default Home;