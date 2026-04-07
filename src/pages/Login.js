import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [phoneNumber, setPhoneNumber] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    navigate("/dashboard");
  };

  return (
    <section className="center-section">
      <form className="form-card" onSubmit={handleSubmit}>
        <h2>Farmer Login</h2>

        <label htmlFor="phone">Phone Number</label>
        <input
          id="phone"
          type="tel"
          value={phoneNumber}
          onChange={(event) => setPhoneNumber(event.target.value)}
          placeholder="Enter phone number"
          required
        />

        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="Enter password"
          required
        />

        <button type="submit" className="primary-btn full-width">
          Login
        </button>
      </form>
    </section>
  );
}

export default Login;
