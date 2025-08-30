import { useState, useContext } from "react";
import { motion } from "framer-motion";
import { useNavigate, Link } from "react-router-dom";
import AuthContext from "../context/AuthContext";
import "./Login.css";

export default function Login() {
  const { login } = useContext(AuthContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // validate existence in users list (client-only, email only)
    const usersRaw = localStorage.getItem("users") || "[]";
    const users = JSON.parse(usersRaw);
    const found = users.find((u) => u.email === email);
    if (!found) return alert("Email hoặc mật khẩu không đúng");
    login({ email });
    navigate("/dashboard", { replace: true });
  };

  return (
    <div className="login-page">
      <motion.div
        initial={{ opacity: 0, y: -20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="login-card"
      >
        <div className="login-header">
          <h1>WebChiTieu</h1>
          <p>Đăng nhập để tiếp tục</p>
        </div>

        <form onSubmit={handleLogin} className="login-form">
          <label>
            <div className="label">Email</div>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </label>
          <label>
            <div className="label">Mật khẩu</div>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </label>

          <button type="submit" className="btn-primary">
            Đăng nhập
          </button>
        </form>

        <div className="login-links">
          <Link to="/forgot" className="link">
            Quên mật khẩu?
          </Link>
          <span>·</span>
          <Link to="/register" className="link">
            Đăng ký
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
