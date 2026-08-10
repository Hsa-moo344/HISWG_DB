import { useState } from "react";
import { useNavigate } from "react-router-dom"; // <-- import navigate
import axios from "axios";
import hiswgCss from "../css/hiswg.module.css";
import HISwgImage from "../Image/hiswg.jpg";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate(); // <-- useNavigate hook

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await axios.post("http://localhost:8000/login", {
        email,
        password,
      });

      // Save token, role, userId
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);
      localStorage.setItem("userId", res.data.userId);

      // Redirect to HomePage after login
      navigate("/home"); // <-- key change, no more /dashboard
    } catch (err) {
      setError(err.response?.data?.error || "Login failed");
    }
  };

  return (
    <div className={hiswgCss.loginContainer}>
      <div className={hiswgCss.loginCard}>
        <div className={hiswgCss.loginLeft}>
          <img src={HISwgImage} alt="Clinic" className={hiswgCss.loginImage} />
        </div>
        <div className={hiswgCss.loginRight}>
          <h2 className={hiswgCss.loginTitle}>HISWG Management System</h2>
          <p className={hiswgCss.loginSubtitle}>Login with your credentials</p>
          <form onSubmit={handleSubmit} className={hiswgCss.loginForm}>
            {error && <p className={hiswgCss.loginError}>{error}</p>}
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button type="submit" className={hiswgCss.loginButton}>
              Login
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
