import { useState } from "react";
import { Link } from "react-router-dom";

function ForgotPassword() {

  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email) {
      alert("Please enter your email.");
      return;
    }

    alert("Password reset link sent!");
  };

  return (
    <div className="auth-container">

      <div className="auth-card">

        <h1>CivicResolve</h1>

        <h2>Forgot Password</h2>

        <p>
          Enter your email address to reset your password.
        </p>

        <form onSubmit={handleSubmit}>

          <label>Email</label>

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <button type="submit">
            Send Reset Link
          </button>

        </form>

        <Link to="/">
          Back to Login
        </Link>

      </div>

    </div>
  );
}

export default ForgotPassword;