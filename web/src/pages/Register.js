import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Auth.css";

function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const navigate = useNavigate();

  function submit(e) {
    e.preventDefault();
    if (password !== confirm) return alert("Mật khẩu không khớp");
    // store user in users list (email only) in localStorage
    const usersRaw = localStorage.getItem("users") || "[]";
    const users = JSON.parse(usersRaw);
    if (users.find((u) => u.email === email)) {
      return alert("Email đã được đăng ký");
    }
    users.push({ email });
    localStorage.setItem("users", JSON.stringify(users));
    // create session in sessionStorage
    sessionStorage.setItem("auth_user", JSON.stringify({ email }));
    navigate("/dashboard", { replace: true });
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>Đăng ký</h2>
        <form onSubmit={submit} className="auth-form">
          <label>
            <div className="label">Email</div>
            <input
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
          <label>
            <div className="label">Xác nhận mật khẩu</div>
            <input
              type="password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              required
            />
          </label>
          <div className="actions">
            <button className="btn btn-primary" type="submit">
              Tạo tài khoản
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Register;
