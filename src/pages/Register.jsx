import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Register() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userType, setUserType] = useState("community");

  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();

    if (!name || !email || !password) {
      alert("Please complete all fields.");
      return;
    }

    alert("Account created successfully!");

    navigate("/");
  };

  return (
    <div className="auth-container">

      <div className="auth-card">

        <h1>CivicResolve</h1>

        <p className="subtitle">
          Create your account
        </p>

        <h2>Register</h2>

        <form onSubmit={handleRegister}>

          <label>Full Name</label>

          <input
            type="text"
            placeholder="Enter your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <label>Email</label>

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label>Password</label>

          <input
            type="password"
            placeholder="Create a password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <label>Account Type</label>

          <select
            value={userType}
            onChange={(e) => setUserType(e.target.value)}
          >

            <option value="community">
              Community Member
            </option>

            <option value="municipality">
              Municipality Official
            </option>

          </select>

          <button type="submit">
            Create Account
          </button>

        </form>

        <p>
          Already have an account?{" "}
          <Link to="/">
            Login
          </Link>
        </p>

      </div>

    </div>
  );
}

export default Register;