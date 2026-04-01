import "./Login.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../services/api";

export default function Login() {
  const navigate = useNavigate();

  const [remember, setRemember] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
  console.log("LOGIN BUTTON CLICKED");

  try {
    const res = await loginUser({ email, password });
    console.log("LOGIN RESPONSE:", res);
    if (res.msg === "login ok") {
  localStorage.setItem("token", res.token);

  // ✅ Save email for avatar
  localStorage.setItem("userEmail", email);

  navigate("/dashboard");
}
    else {
      alert("Invalid email or password");
    }
  } catch (err) {
    console.error(err);
    alert("Invalid email or password");
  }
};

  return (
    <div className="login-wrapper">
      {/* LEFT SIDE */}
      <div className="login-left">
        <h1>Welcome Back!</h1>
      </div>

      {/* RIGHT SIDE */}
      <div className="login-right">
        <div className="login-card">
          <h2>Login</h2>
          <p className="subtitle">
            Welcome back! Please login to your account.
          </p>

          <div className="input-group">
            <label>User Name</label>
            <input
              type="text"
              placeholder="username@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="input-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="********"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="options">
            <label className="remember">
              <input
                type="checkbox"
                checked={remember}
                onChange={() => setRemember(!remember)}
              />
              Remember me
            </label>

            <p className="forgot" onClick={() => navigate("/recover")}>
              Recover password
            </p>
          </div>

          <button className="login-btn" onClick={handleLogin}>
            Login
          </button>

          <p className="signup">
            New User? <span onClick={() => navigate("/signup")}>Signup</span>
          </p>
        </div>
      </div>
    </div>
  );
}
