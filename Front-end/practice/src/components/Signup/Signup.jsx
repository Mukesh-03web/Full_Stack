import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Signup.css";

const Signup = () => {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

 const handleSignup = async () => {
  setError("");

  if (password !== confirmPassword) {
    setError("Passwords do not match");
    return;
  }

  const response = await fetch("http://127.0.0.1:8000/signup/", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ username, password }),
  });

  const data = await response.json();
  console.log("Signup response:", data); 

  if (!response.ok) {
    setError("Username already exists or signup failed");
    return;
  }

  navigate("/Login");
};

  return (
    <div className="login-container">
      <h1>Sign Up</h1>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <label>Username</label>
      <input
        type="text"
        placeholder="Enter username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <label>Password</label>
      <input
        type="password"
        placeholder="Enter password"
        value={password}
        minLength={8}
        onChange={(e) => setPassword(e.target.value)}
      />

      <label>Confirm Password</label>
      <input
        type="password"
        placeholder="Re-enter password"
        value={confirmPassword}
        minLength={8}
        onChange={(e) => setConfirmPassword(e.target.value)}
      />

      <button onClick={handleSignup}>Create Account</button>
    </div>
  );
};

export default Signup;
