import "./Signup.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signupUser } from "../services/api";


export default function Signup() {
  const [agree, setAgree] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const handleSignup = async (e) => {
  e.preventDefault();   // 🔥 THIS IS THE FIX

  console.log("SIGNUP BUTTON CLICKED");

  try {
    const res = await signupUser({ email, password });
    console.log("SIGNUP RESPONSE:", res);

    if (res.msg === "signup ok") {
      alert("Signup successful. Please login.");
    } else {
      alert(res.msg);
    }
  } catch (err) {
    alert("Signup failed");
  }
};
  return (
    <div className="signup-wrapper">
      {/* LEFT SIDE */}
      <div className="signup-left">
        <h1>Welcome to LifeOS!</h1>
      </div>

      {/* RIGHT SIDE */}
      <div className="signup-right">
        <div className="signup-card">
          <h2>Sign Up</h2>
          <p className="subtitle">
            Create your account and start your journey.
          </p>

          <div className="input-group">
            <label>Full Name</label>
            <input type="text" placeholder="Your full name" />
          </div>

          <div className="input-group">
            <label>Email</label>
            <input
  type="email"
  placeholder="you@example.com"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
/>
          </div>

          <div className="input-group">
            <label>Password</label>
            <input
  type="password"
  placeholder="Create a password"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
/>
          </div>

          <div className="input-group">
            <label>Confirm Password</label>
            <input type="password" placeholder="Re-enter password" />
          </div>

          <div className="options">
            <label className="agree">
              <input
                type="checkbox"
                checked={agree}
                onChange={() => setAgree(!agree)}
              />
              I agree to the Terms & Privacy Policy
            </label>
          </div>

          <form onSubmit={handleSignup}>
  <button type="submit" className="signup-btn">
    Create Account
  </button>
</form>
          <p className="login-link">
  Already have an account?{" "}
  <span onClick={() => navigate("/login")}>Login</span>
</p>

        </div>
      </div>
    </div>
  );
}
