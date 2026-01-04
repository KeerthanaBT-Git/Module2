import { useState } from "react";

function CardDemo() {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "16px",
        borderRadius: "8px",
        width: "280px",
        background: "#fff",
      }}
    >
      <h3 style={{ margin: 0 }}>Simple Card</h3>
      <p style={{ marginTop: 8, color: "#555" }}>
        This is a basic Card component demo.
      </p>

      <button
        onClick={() => setExpanded((e) => !e)}
        style={{
          marginTop: 12,
          padding: "8px 12px",
          borderRadius: "6px",
          border: "1px solid #888",
          cursor: "pointer",
        }}
      >
        {expanded ? "Hide Details" : "Show Details"}
      </button>

      {expanded && (
        <div
          style={{
            marginTop: 12,
            padding: "10px",
            background: "#f7f7f7",
            borderRadius: "6px",
          }}
        >
          <p style={{ margin: 0 }}>
            Cards can contain text, images, actions, and more.
          </p>
        </div>
      )}
    </div>
  );
}

export default CardDemo;
