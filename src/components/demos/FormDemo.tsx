import { useState } from "react";

function FormDemo() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Submitted:\nName: ${name}\nEmail: ${email}`);
  };

  return (
    <div style={{ padding: "16px" }}>
      <h3>Form Demo</h3>

      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "12px",
          maxWidth: "280px",
        }}
      >
        <div>
          <label>
            Name:
            <br />
            <input
              type="text"
              value={name}
              placeholder="Enter your name"
              onChange={(e) => setName(e.target.value)}
              style={{ width: "100%", padding: "6px" }}
            />
          </label>
        </div>

        <div>
          <label>
            Email:
            <br />
            <input
              type="email"
              value={email}
              placeholder="Enter your email"
              onChange={(e) => setEmail(e.target.value)}
              style={{ width: "100%", padding: "6px" }}
            />
          </label>
        </div>

        <button type="submit" style={{ padding: "8px 12px" }}>
          Submit
        </button>
      </form>
    </div>
  );
}

export default FormDemo;
