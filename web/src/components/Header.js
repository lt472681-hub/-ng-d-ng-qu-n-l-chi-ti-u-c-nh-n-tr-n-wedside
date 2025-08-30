import React, { useContext, useState, useRef, useEffect } from "react";
import AuthContext from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import "./Header.css";

function Header() {
  const { user, logout, login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const ref = useRef();

  useEffect(() => {
    function onDoc(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener("click", onDoc);
    return () => document.removeEventListener("click", onDoc);
  }, []);

  // close menu when user changes (e.g., logout)
  useEffect(() => {
    setOpen(false);
  }, [user]);

  function doLogout() {
    logout();
    navigate("/login", { replace: true });
  }

  const initials = user?.email ? user.email.charAt(0).toUpperCase() : "U";
  const [profileOpen, setProfileOpen] = useState(false);
  const [profile, setProfile] = useState({ name: "", email: "" });
  const fileRef = useRef();

  useEffect(() => {
    if (user)
      setProfile({
        name: user.name || "",
        email: user.email || "",
        avatar: user.avatar || null,
      });
  }, [user]);

  function onUpload(e) {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result;
      setProfile((p) => ({ ...p, avatar: dataUrl }));
      // persist into AuthContext (and sessionStorage via login)
      try {
        const merged = { ...(user || {}), avatar: dataUrl };
        login(merged);
      } catch (err) {
        // fallback: write to sessionStorage
        try {
          const raw = sessionStorage.getItem("auth_user");
          const u = raw ? JSON.parse(raw) : {};
          u.avatar = dataUrl;
          sessionStorage.setItem("auth_user", JSON.stringify(u));
        } catch (e) {}
      }
    };
    reader.readAsDataURL(f);
  }

  function saveProfile() {
    try {
      const merged = {
        ...(user || {}),
        name: profile.name,
        email: profile.email,
        avatar: profile.avatar,
      };
      login(merged);
      setProfileOpen(false);
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <header className="app-header">
      <div className="header-left">
        <div className="brand"></div>
      </div>
      <div className="header-right" ref={ref}>
        {user ? (
          <>
            <div
              className="avatar"
              onClick={() => setOpen((v) => !v)}
              title={user?.email || "User"}
            >
              {user?.avatar ? (
                <img
                  src={user.avatar}
                  alt="avatar"
                  style={{ width: "100%", height: "100%", borderRadius: "50%" }}
                />
              ) : (
                initials
              )}
            </div>
            {open && (
              <div className="avatar-menu">
                <div className="avatar-item">{user?.email || "Khách"}</div>
                <button
                  className="avatar-item btn-ghost"
                  onClick={() => {
                    setProfileOpen(true);
                    setOpen(false);
                  }}
                >
                  Hồ sơ
                </button>
                <button className="avatar-item btn-ghost" onClick={doLogout}>
                  Đăng xuất
                </button>
              </div>
            )}

            {profileOpen && (
              <div className="profile-modal">
                <div className="profile-card">
                  <h3>Hồ sơ cá nhân</h3>
                  <div
                    style={{ display: "flex", gap: 12, alignItems: "center" }}
                  >
                    <div
                      style={{
                        width: 64,
                        height: 64,
                        borderRadius: 8,
                        overflow: "hidden",
                        background: "#f1f5f9",
                      }}
                    >
                      {profile.avatar ? (
                        <img
                          src={profile.avatar}
                          alt="avatar"
                          style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                          }}
                        />
                      ) : (
                        <div
                          style={{
                            width: "100%",
                            height: "100%",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            color: "#334155",
                          }}
                        >
                          {(profile.email || "").charAt(0).toUpperCase()}
                        </div>
                      )}
                    </div>
                    <div>
                      <div style={{ marginBottom: 8 }}>
                        <input
                          ref={fileRef}
                          type="file"
                          accept="image/*"
                          onChange={onUpload}
                        />
                      </div>
                      <div style={{ fontSize: 12, color: "#64748b" }}>
                        Tải ảnh lên từ máy
                      </div>
                    </div>
                  </div>
                  <div style={{ marginTop: 12 }}>
                    <label style={{ display: "block", fontSize: 13 }}>
                      Họ tên
                    </label>
                    <input
                      value={profile.name || ""}
                      onChange={(e) =>
                        setProfile((p) => ({ ...p, name: e.target.value }))
                      }
                    />
                  </div>
                  <div style={{ marginTop: 8 }}>
                    <label style={{ display: "block", fontSize: 13 }}>
                      Email
                    </label>
                    <input
                      value={profile.email || ""}
                      onChange={(e) =>
                        setProfile((p) => ({ ...p, email: e.target.value }))
                      }
                    />
                  </div>
                  <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
                    <button onClick={saveProfile} className="btn">
                      Lưu
                    </button>
                    <button
                      onClick={() => setProfileOpen(false)}
                      className="btn-ghost"
                    >
                      Đóng
                    </button>
                  </div>
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="auth-links">
            <Link to="/login" className="link">
              Đăng nhập
            </Link>
            <Link to="/register" className="link" style={{ marginLeft: 8 }}>
              Đăng ký
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;
