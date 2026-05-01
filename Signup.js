import React, { useState } from "react";

function Signup({ switchPage }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [vehicle, setVehicle] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSignup = () => {
    // Empty check
    if (!name || !email || !phone || !vehicle || !password) {
      setError("⚠️ Please fill all fields");
      return;
    }

    // Email validation
    if (!email.includes("@")) {
      setError("⚠️ Enter valid email");
      return;
    }

    // Phone validation
    if (phone.length !== 10) {
      setError("⚠️ Enter valid 10-digit phone number");
      return;
    }

    // Password validation
    if (password.length < 4) {
      setError("⚠️ Password must be at least 4 characters");
      return;
    }

    // Success
    setError("");
    alert("✅ Signup successful!");
    switchPage();
  };

  return (
    <div className="card">
      <h2>📝 Sign Up</h2>

      <input
        type="text"
        placeholder="Full Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="email"
        placeholder="Email ID"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="text"
        placeholder="Phone Number"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />

      <input
        type="text"
        placeholder="Vehicle Number"
        value={vehicle}
        onChange={(e) => setVehicle(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      {/* ERROR MESSAGE */}
      {error && <p className="error">{error}</p>}

      <button onClick={handleSignup}>Register</button>

      <p
        onClick={switchPage}
        style={{ cursor: "pointer", marginTop: "10px" }}
      >
        Already have an account? Login
      </p>
    </div>
  );
}

export default Signup;