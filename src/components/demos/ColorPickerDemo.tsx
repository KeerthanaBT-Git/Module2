import { useState } from "react";

function ColorPickerDemo() {
  const [color, setColor] = useState("#ff0000");

  return (
    <div style={{ padding: "16px" }}>
      <h3>Color Picker Demo</h3>

      <input
        type="color"
        value={color}
        onChange={(e) => setColor(e.target.value)}
        style={{
          width: "60px",
          height: "40px",
          border: "none",
          cursor: "pointer",
        }}
      />

      <p style={{ marginTop: "12px" }}>
        Selected Color: <strong>{color}</strong>
      </p>

      <div
        style={{
          width: "120px",
          height: "60px",
          borderRadius: "8px",
          border: "1px solid #ccc",
          background: color,
        }}
      ></div>
    </div>
  );
}

export default ColorPickerDemo;
