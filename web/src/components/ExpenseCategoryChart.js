import React, { useMemo } from "react";
import "./ExpenseCategoryChart.css";

function aggregateByCategory(expenses = []) {
  const map = new Map();
  for (const e of expenses) {
    const cat = e.category || "Khác";
    map.set(cat, (map.get(cat) || 0) + Number(e.amount || 0));
  }
  return Array.from(map.entries())
    .map(([k, v]) => ({ category: k, total: v }))
    .sort((a, b) => b.total - a.total);
}

function ExpenseCategoryChart({ expenses = [] }) {
  const list = useMemo(() => aggregateByCategory(expenses), [expenses]);
  const max = Math.max(1, ...list.map((l) => l.total));

  if (list.length === 0)
    return (
      <div className="category-chart card">
        <div className="no-data">Không có dữ liệu theo mục</div>
      </div>
    );

  return (
    <div className="category-chart card">
      <h4>Chi tiêu theo mục</h4>
      <div className="bars">
        {list.map((item) => (
          <div className="bar-row" key={item.category}>
            <div className="label">{item.category}</div>
            <div className="bar-wrap">
              <div
                className="bar"
                style={{ width: `${Math.round((item.total / max) * 100)}%` }}
              />
            </div>
            <div className="value">{item.total}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ExpenseCategoryChart;
