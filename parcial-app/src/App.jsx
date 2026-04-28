// App.jsx
import { useEffect, useState } from "react";
import CharacterCard from "./CharacterCard";
import Loader from "./Loader";
import Error from "./Error";
import Model3D from "./Model3D";

function App() {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [selectedCharacter, setSelectedCharacter] = useState(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [tab, setTab] = useState("all"); // "all" | "favorites"

  // Favoritos desde localStorage
  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("rm_favorites")) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    fetch("https://rickandmortyapi.com/api/character")
      .then((res) => res.json())
      .then((data) => {
        setCharacters(data.results);
        setLoading(false);
      })
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  }, []);

  // Guardar favoritos en localStorage cada vez que cambian
  useEffect(() => {
    localStorage.setItem("rm_favorites", JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (char) => {
    setFavorites((prev) =>
      prev.find((f) => f.id === char.id)
        ? prev.filter((f) => f.id !== char.id)
        : [...prev, char]
    );
  };

  const isFavorite = (id) => favorites.some((f) => f.id === id);

  // Lista según pestaña activa
  const baseList = tab === "favorites" ? favorites : characters;

  const filtered = baseList.filter((char) => {
    const matchesSearch = char.name.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "All" || char.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  if (loading) return <Loader />;
  if (error) return <Error />;

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif", background: "#0d0d0d", minHeight: "100vh" }}>
      <h1 style={{ textAlign: "center", color: "#00ffc8", margin: "0 0 4px" }}>
        🛸 Rick and Morty App
      </h1>
      <p style={{ textAlign: "center", color: "#888", margin: "0 0 20px" }}>
        Haz click en un personaje para verlo en 3D
      </p>

      {/* TABS */}
      <div style={{
        display: "flex",
        justifyContent: "center",
        gap: "8px",
        marginBottom: "16px",
      }}>
        <button
          onClick={() => setTab("all")}
          style={{
            padding: "8px 24px",
            borderRadius: "8px",
            border: "none",
            background: tab === "all" ? "#00ffc8" : "#1a1a1a",
            color: tab === "all" ? "#000" : "#888",
            fontWeight: tab === "all" ? "bold" : "normal",
            cursor: "pointer",
            fontSize: "0.9rem",
            transition: "all 0.2s ease",
          }}
        >
          🌐 Todos
        </button>
        <button
          onClick={() => setTab("favorites")}
          style={{
            padding: "8px 24px",
            borderRadius: "8px",
            border: "none",
            background: tab === "favorites" ? "#00ffc8" : "#1a1a1a",
            color: tab === "favorites" ? "#000" : "#888",
            fontWeight: tab === "favorites" ? "bold" : "normal",
            cursor: "pointer",
            fontSize: "0.9rem",
            transition: "all 0.2s ease",
          }}
        >
          ⭐ Favoritos ({favorites.length})
        </button>
      </div>

      {/* FILTROS */}
      <div className="filters" style={{
        display: "flex",
        gap: "12px",
        marginBottom: "20px",
        flexWrap: "wrap",
        justifyContent: "center",
      }}>
        <input
          type="text"
          placeholder="🔍 Buscar personaje..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: "10px 16px",
            borderRadius: "8px",
            border: "1px solid #333",
            background: "#1a1a1a",
            color: "#fff",
            fontSize: "0.9rem",
            width: "220px",
            outline: "none",
          }}
        />
        {["All", "Alive", "Dead", "unknown"].map((status) => (
          <button
            key={status}
            onClick={() => setStatusFilter(status)}
            style={{
              padding: "10px 18px",
              borderRadius: "8px",
              border: "1px solid",
              borderColor: statusFilter === status ? "#00ffc8" : "#333",
              background: statusFilter === status ? "#00ffc822" : "#1a1a1a",
              color: statusFilter === status ? "#00ffc8" : "#888",
              cursor: "pointer",
              fontSize: "0.85rem",
              transition: "all 0.2s ease",
            }}
          >
            {status === "All" && "🌐 Todos"}
            {status === "Alive" && "🟢 Vivos"}
            {status === "Dead" && "💀 Muertos"}
            {status === "unknown" && "❓ Desconocido"}
          </button>
        ))}
      </div>

      {/* LAYOUT */}
      <div className="layout" style={{
        display: "flex",
        gap: "24px",
        alignItems: "flex-start",
      }}>

        {/* GRID */}
        <div style={{ flex: 1 }}>
          <p style={{ color: "#555", fontSize: "0.8rem", margin: "0 0 12px" }}>
            {filtered.length} personaje{filtered.length !== 1 ? "s" : ""} encontrado{filtered.length !== 1 ? "s" : ""}
          </p>

          {filtered.length === 0 ? (
            <div style={{
              textAlign: "center",
              color: "#555",
              padding: "60px 20px",
              fontSize: "1rem",
            }}>
              {tab === "favorites"
                ? "Aún no tienes favoritos"
                : "No se encontraron personajes"}
            </div>
          ) : (
            <div className="cards-grid" style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))",
              gap: "16px",
              maxHeight: "80vh",
              overflowY: "auto",
              paddingRight: "8px",
            }}>
              {filtered.map((char) => (
                <CharacterCard
                  key={char.id}
                  char={char}
                  onSelect={setSelectedCharacter}
                  isSelected={selectedCharacter?.id === char.id}
                  isFavorite={isFavorite(char.id)}
                  onToggleFavorite={toggleFavorite}
                />
              ))}
            </div>
          )}
        </div>

        {/* MODELO 3D */}
        <div className="model-panel" style={{
          width: "380px",
          flexShrink: 0,
          position: "sticky",
          top: "20px",
        }}>
          <Model3D character={selectedCharacter} />
        </div>

      </div>
    </div>
  );
}

export default App;