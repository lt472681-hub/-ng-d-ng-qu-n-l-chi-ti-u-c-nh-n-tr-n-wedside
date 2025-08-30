import React from "react";
import { NavLink } from "react-router-dom";
import "./Sidebar.css";

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">Chi tiêu</div>
      <nav>
        <NavLink
          to="/dashboard"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          Dashboard
        </NavLink>
        <NavLink to="/transactions">Giao dịch</NavLink>
        <NavLink to="/categories">Danh mục</NavLink>
        <NavLink to="/budget">Ngân sách</NavLink>
        <NavLink to="/reports">Báo cáo</NavLink>
        <NavLink to="/wallets">Ví</NavLink>
      </nav>
    </aside>
  );
}

export default Sidebar;
