import { useState } from "react";

function ToggleDemo() {
  const [on, setOn] = useState(false);

  return (
    <div style={{ padding: "16px" }}>
      <h3>Toggle Demo</h3>

      <p>
        Status: <strong>{on ? "ON" : "OFF"}</strong>
      </p>

      <button onClick={() => setOn(!on)} style={{ padding: "8px 12px" }}>
        Toggle
      </button>
    </div>
  );
}

export default ToggleDemo;
