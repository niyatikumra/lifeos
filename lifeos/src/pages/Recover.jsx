import "./Recover.css";
import { useNavigate } from "react-router-dom";

export default function Recover() {
  const navigate = useNavigate();

  return (
    <div className="recover-wrapper">
      {/* LEFT SIDE */}
      <div className="recover-left">
        <h1>Forgot Password</h1>
      </div>

      {/* RIGHT SIDE */}
      <div className="recover-right">
        <div className="recover-card">
          <h2>Forgot Password?</h2>
          <p className="subtitle">
            Enter your email and we’ll send you a reset link.
          </p>

          <div className="input-group">
            <label>Email</label>
            <input type="email" placeholder="you@example.com" />
          </div>

          <button className="recover-btn">Send Reset Link</button>

          <p className="back-login">
            Remember your password?{" "}
            <span onClick={() => navigate("/login")}>Login</span>
          </p>
        </div>
      </div>
    </div>
  );
}
