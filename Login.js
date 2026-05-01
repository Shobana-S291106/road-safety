import React, { useState } from "react";

function Login({ switchPage, onLogin }) {
  const [showForgot, setShowForgot] = useState(false);
  const [showOTP, setShowOTP] = useState(false);

  // Form states
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");

  const [forgotPhone, setForgotPhone] = useState("");
  const [otp, setOtp] = useState("");

  const [error, setError] = useState("");

  /* =========================
     LOGIN VALIDATION
  ========================= */
  const handleLogin = () => {
    if (!name || !phone || !password) {
      setError("⚠️ Please fill all fields");
      return;
    }

    if (phone.length !== 10) {
      setError("⚠️ Enter valid 10-digit phone number");
      return;
    }

    setError("");
    onLogin();
  };

  /* =========================
     SEND OTP
  ========================= */
  const handleSendOTP = () => {
    if (!forgotPhone) {
      setError("⚠️ Enter phone number");
      return;
    }

    if (forgotPhone.length !== 10) {
      setError("⚠️ Enter valid phone number");
      return;
    }

    setError("");
    setShowOTP(true);
  };

  /* =========================
     VERIFY OTP
  ========================= */
  const handleVerifyOTP = () => {
    if (!otp) {
      setError("⚠️ Enter OTP");
      return;
    }

    if (otp !== "1234") {
      setError("❌ Invalid OTP (use 1234 for demo)");
      return;
    }

    setError("");
    onLogin();
  };

  return (
    <div className="card">
      <h2>🚗 Road Safety</h2>
      <p>Ride Safe, Stay Safe</p>

      {/* LOGIN */}
      {!showForgot && (
        <>
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
  type="tel"
  inputMode="numeric"
  placeholder="Phone Number"
  value={phone}
  onChange={(e) => {
    const value = e.target.value;
    if (/^\d*$/.test(value)) {
      setPhone(value);
    }
  }}
  maxLength={10}
/>

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {/* ERROR */}
          {error && <p className="error">{error}</p>}

          <button onClick={handleLogin}>Login</button>

          <p className="link" onClick={() => {
            setError("");
            setShowForgot(true);
          }}>
            Forgot Password?
          </p>

          <p className="link" onClick={switchPage}>
            Don't have an account? Sign Up
          </p>
        </>
      )}

      {/* FORGOT PASSWORD */}
      {showForgot && !showOTP && (
        <>
          <h3>Reset Password</h3>

          <input
            type="text"
            placeholder="Enter Phone Number"
            value={forgotPhone}
            onChange={(e) => setForgotPhone(e.target.value)}
          />

          {error && <p className="error">{error}</p>}

          <button onClick={handleSendOTP}>
            Send Verification Code
          </button>

          <p className="link" onClick={() => {
            setShowForgot(false);
            setError("");
          }}>
            Back to Login
          </p>
        </>
      )}

      {/* OTP */}
      {showForgot && showOTP && (
        <>
          <h3>Enter OTP</h3>

          <input
            type="text"
            placeholder="Enter Code"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
          />

          {error && <p className="error">{error}</p>}

          <button onClick={handleVerifyOTP}>
            Verify & Login
          </button>

          <p className="link" onClick={() => {
            setShowOTP(false);
            setError("");
          }}>
            Resend Code
          </p>
        </>
      )}
    </div>
  );
}

export default Login;