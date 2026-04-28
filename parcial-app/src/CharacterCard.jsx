// CharacterCard.jsx
function CharacterCard({ char, onSelect, isSelected, isFavorite, onToggleFavorite }) {
  return (
    <div
      onClick={() => onSelect(char)}
      style={{
        cursor: "pointer",
        borderRadius: "12px",
        overflow: "hidden",
        border: isSelected ? "2px solid #00ffc8" : "2px solid transparent",
        boxShadow: isSelected
          ? "0 0 16px rgba(0,255,200,0.4)"
          : "0 2px 8px rgba(0,0,0,0.3)",
        transition: "all 0.2s ease",
        background: "#111",
        transform: isSelected ? "scale(1.04)" : "scale(1)",
        position: "relative",
      }}
    >
      {/* Botón favorito */}
      <button
        onClick={(e) => {
          e.stopPropagation(); // no selecciona el personaje al marcar favorito
          onToggleFavorite(char);
        }}
        style={{
          position: "absolute",
          top: "6px",
          right: "6px",
          background: isFavorite ? "#ffcc00" : "#00000088",
          border: "none",
          borderRadius: "50%",
          width: "28px",
          height: "28px",
          fontSize: "0.85rem",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transition: "all 0.2s ease",
          zIndex: 1,
        }}
      >
        {isFavorite ? "⭐" : "☆"}
      </button>

      <img
        src={char.image}
        alt={char.name}
        style={{ width: "100%", display: "block" }}
      />
      <div style={{ padding: "8px" }}>
        <h3 style={{ margin: 0, fontSize: "0.85rem", color: "#fff" }}>
          {char.name}
        </h3>
        <p style={{ margin: "4px 0 0", fontSize: "0.75rem", color: "#888" }}>
          {char.status}
        </p>
      </div>
    </div>
  );
}

export default CharacterCard;