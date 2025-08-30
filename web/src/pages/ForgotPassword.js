import React, { useState } from "react";
import "./Auth.css";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  function submit(e) {
    e.preventDefault();
    // demo: just show confirmation
    setSent(true);
  }
  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>Quên mật khẩu</h2>
        {!sent ? (
          <form className="auth-form" onSubmit={submit}>
            <label>
              <div className="label">Email</div>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </label>
            <div className="actions">
              <button className="btn btn-primary" type="submit">
                Gửi liên kết đặt lại
              </button>
            </div>
          </form>
        ) : (
          <div>Đã gửi email hướng dẫn đặt lại mật khẩu.</div>
        )}
      </div>
    </div>
  );
}
export default ForgotPassword;
