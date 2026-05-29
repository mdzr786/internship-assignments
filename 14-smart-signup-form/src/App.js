import React, { useState } from "react";

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const validateForm = () => {
    // Email check
    if (!email.includes("@")) {
      setMessage("Invalid email!");
      return;
    }

    // Password check
    if (password.length < 6) {
      setMessage("Password must be at least 6 characters!");
      return;
    }

    setMessage("Signup successful!");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Signup Form</h1>

      <input
        type="email"
        placeholder="Enter email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <br /><br />

      <input
        type="password"
        placeholder="Enter password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <br /><br />

      <button onClick={validateForm}>Signup</button>

      <p>{message}</p>
    </div>
  );
}

export default App;