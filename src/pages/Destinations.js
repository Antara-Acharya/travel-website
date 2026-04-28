import { useState } from "react";
import { Link } from "react-router-dom";
import data from "../data/destinations.json";

function Destinations() {
  const [search, setSearch] = useState("");

  function saveFavorite(place) {
  let fav = JSON.parse(localStorage.getItem("favorites")) || [];

  // avoid duplicate
  const alreadyExists = fav.find((p) => p.id === place.id);
  if (!alreadyExists) {
    fav.push(place);
    localStorage.setItem("favorites", JSON.stringify(fav));
    alert("Added to favorites ❤️");
  } else {
    alert("Already added!");
  }
}

  const filteredData = data.filter((place) =>
    place.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "20px" }}>
      <h2>Destinations</h2>

      <input
        type="text"
        placeholder="Search destination..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: "10px",
          width: "300px",
          marginBottom: "20px",
        }}
      />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px",
        }}
      >
        {filteredData.map((place) => (
          <Link
            key={place.id}
            to={`/details/${place.id}`}
            style={{ textDecoration: "none", color: "black" }}
          >
            <div
              style={{
                border: "1px solid #ddd",
                borderRadius: "12px",
                overflow: "hidden",
                boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
              }}
            >
              <img
                src={place.image}
                  alt=""                style={{
                  width: "100%",
                  height: "150px",
                  objectFit: "cover",
                }}
              />

              <div style={{ padding: "10px", background: "white" }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
  <h3 style={{ margin: 0, color: "black" }}>{place.name}</h3>

  <button
    onClick={(e) => {
      e.preventDefault();
      saveFavorite(place);
    }}
    style={{
      border: "none",
      background: "none",
      cursor: "pointer",
      fontSize: "18px",
    }}
  >
    ❤️
  </button>
</div>
                <p>₹{place.price}</p>
                <p>⭐ {place.rating}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Destinations;