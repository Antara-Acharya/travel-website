function About() {
  return (
    <div style={{ padding: "40px", background: "#f8f9fa", minHeight: "100vh" }}>
      
      {/* Title */}
      <h1 style={{ textAlign: "center", marginBottom: "20px" }}>
        About Our Travel App 🌍
      </h1>

      <p style={{ textAlign: "center", maxWidth: "600px", margin: "auto" }}>
        This is a modern travel booking website where users can explore destinations,
        view details, and save their favorite places easily.
      </p>

      {/* Features Section */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px",
          marginTop: "40px",
        }}
      >
        {/* Card 1 */}
        <div style={cardStyle}>
          <h3>🌍 Explore Destinations</h3>
          <p>Find amazing places like beaches, mountains, and cities.</p>
        </div>

        {/* Card 2 */}
        <div style={cardStyle}>
          <h3>❤️ Save Favorites</h3>
          <p>Save your favorite destinations for future trips.</p>
        </div>

        {/* Card 3 */}
        <div style={cardStyle}>
          <h3>📅 Plan Trips</h3>
          <p>Plan your travel based on budget and preferences.</p>
        </div>
      </div>

      {/* Footer Note */}
      <p style={{ textAlign: "center", marginTop: "50px", color: "#555" }}>
        Built using React | Designed for learning & portfolio 💼
      </p>
    </div>
  );
}

const cardStyle = {
  background: "white",
  padding: "20px",
  borderRadius: "12px",
  boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  textAlign: "center",
};

export default About;