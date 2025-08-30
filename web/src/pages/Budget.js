import React, { useState } from "react";
import { FaWallet, FaPlus } from "react-icons/fa";
import './Budget.css';

function Budget() {
  const [budgets, setBudgets] = useState([
    { category: "Ăn uống", limit: 3000000 },
    { category: "Di chuyển", limit: 1000000 },
  ]);
  const [category, setCategory] = useState("");
  const [limit, setLimit] = useState("");

  const addBudget = (e) => {
    e.preventDefault();
    if (!category || !limit) return;
    setBudgets([...budgets, { category, limit: Number(limit) }]);
    setCategory("");
    setLimit("");
  };

  return (
    <div className="budget-page">
      {/* Header */}
      <div className="budget-header">
        <div className="budget-header-left">
          <FaWallet className="icon" />
          <div>
            <h2>Quản lý Ngân sách</h2>
            <div className="muted">Thiết lập hạn mức theo danh mục và theo dõi sử dụng</div>
          </div>
        </div>
      </div>

      {/* Form thêm ngân sách */}
      <form onSubmit={addBudget} className="budget-form">
        <div className="field">
          <label>Danh mục</label>
          <input type="text" value={category} onChange={(e) => setCategory(e.target.value)} placeholder="Ví dụ: Giải trí" />
        </div>
        <div className="field">
          <label>Hạn mức (VND)</label>
          <input type="number" value={limit} onChange={(e) => setLimit(e.target.value)} placeholder="Nhập số tiền" />
        </div>
        <div className="actions">
          <button type="submit" className="btn btn-primary"><FaPlus /> Thêm</button>
        </div>
      </form>

      {/* Danh sách ngân sách */}
      <div className="budget-list card">
        <h3>Danh sách ngân sách</h3>
        <div className="list">
          {budgets.map((b, i) => (
            <div className="budget-row" key={i}>
              <div className="left">
                <div className="cat">{b.category}</div>
                <div className="muted">Hạn mức: {b.limit.toLocaleString()} đ</div>
              </div>
              <div className="right">
                <div className="amount">{b.limit.toLocaleString()} đ</div>
                <div className="progress">
                  <div className="bar" style={{ width: `${Math.min(100, (Math.random()*60)+10)}%` }} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Budget;
