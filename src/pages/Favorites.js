import { useEffect, useState } from "react";

function Favorites() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorites(data);
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>My Favorites ❤️</h2>

      {favorites.length === 0 ? (
        <p>No favorites yet</p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "20px",
          }}
        >
          {favorites.map((place) => (
            <div
              key={place.id}
              style={{
                border: "1px solid #ddd",
                borderRadius: "12px",
                overflow: "hidden",
                boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
              }}
            >
              <img
                src={place.image}
                alt="place"
                style={{
                  width: "100%",
                  height: "150px",
                  objectFit: "cover",
                }}
              />

              <div style={{ padding: "10px" }}>
                <h3>{place.name}</h3>
                <p>₹{place.price}</p>
                <p>⭐ {place.rating}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Favorites;