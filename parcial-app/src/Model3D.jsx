import "@google/model-viewer";

// Pool de modelos 3D públicos, variados y sci-fi
// Cada personaje obtiene un modelo diferente según su id
const MODELS = [
  {
    src: "https://modelviewer.dev/shared-assets/models/Astronaut.glb",
    label: "Astronauta Espacial",
    emoji: "🧑‍🚀",
  },
  {
    src: "https://modelviewer.dev/shared-assets/models/RobotExpressive.glb",
    label: "Robot Alienígena",
    emoji: "🤖",
  },
  {
    src: "https://modelviewer.dev/shared-assets/models/NeilArmstrong.glb",
    label: "Explorador Lunar",
    emoji: "🌕",
  },
  {
    src: "https://cdn.jsdelivr.net/gh/nicktarnold/EPAM-3D@main/Astronaut.glb",
    label: "Nave Galáctica",
    emoji: "🛸",
  },
  {
    src: "https://modelviewer.dev/shared-assets/models/shishkebab.glb",
    label: "Artefacto Alienígena",
    emoji: "👾",
  },
];

export default function Model3D({ character }) {
  const model = character
    ? MODELS[character.id % MODELS.length]
    : MODELS[0];

  return (
    <div style={{
      background: "linear-gradient(135deg, #0a0a2e 0%, #1a1a4e 100%)",
      borderRadius: "16px",
      padding: "24px",
      margin: "20px auto",
      maxWidth: "420px",
      textAlign: "center",
      boxShadow: "0 0 30px rgba(0,255,200,0.15)",
      border: "1px solid rgba(0,255,200,0.25)",
      transition: "all 0.3s ease",
    }}>
      <h2 style={{ color: "#00ffc8", margin: "0 0 4px", fontSize: "1.1rem" }}>
        {character
          ? `${model.emoji} ${character.name}`
          : "🛸 Selecciona un personaje"}
      </h2>

      {character && (
        <p style={{ color: "#888", margin: "0 0 12px", fontSize: "0.8rem" }}>
          {character.species} · {character.status} · {model.label}
        </p>
      )}

      <model-viewer
        key={model.src + character?.id}   // fuerza re-render al cambiar personaje
        src={model.src}
        auto-rotate
        camera-controls
        shadow-intensity="1"
        style={{ width: "100%", height: "300px", background: "transparent" }}
      />
    </div>
  );
}