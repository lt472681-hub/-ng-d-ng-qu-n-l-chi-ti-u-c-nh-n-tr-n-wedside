import React from "react";

function ExpenseList({ expenses, onEdit, onDelete }) {
  if (!expenses || expenses.length === 0) return <div></div>;

  const total = expenses.reduce((s, e) => s + Number(e.amount || 0), 0);

  return (
    <div className="expense-list">
      <h2>Danh sách chi tiêu</h2>
      <div className="total">Tổng: {total.toLocaleString()}</div>
      <ul>
        {expenses.map((e) => (
          <li key={e.id}>
            <div className="row">
              <div className="meta">
                <div className="title">{e.title}</div>
                <div className="category">{e.category}</div>
                <div className="date">{new Date(e.date).toLocaleString()}</div>
              </div>
              <div className="actions">
                <div className="amount">
                  {Number(e.amount).toLocaleString()}
                </div>
                <button className="btn btn-ghost" onClick={() => onEdit(e)}>
                  Sửa
                </button>
                <button
                  className="btn"
                  style={{
                    background: "transparent",
                    border: "1px solid var(--border)",
                    color: "var(--danger)",
                  }}
                  onClick={() => onDelete(e.id)}
                >
                  Xóa
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ExpenseList;
