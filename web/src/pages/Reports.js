import React, { useEffect, useMemo, useState } from "react";
import OverviewChart from "../components/OverviewChart";

function seedDemoTransactions() {
  // deterministic demo transactions across last 6 months (stable, non-zero values)
  const now = new Date();
  const demo = [];
  let id = 2000;
  const categories = [
    "Ăn uống",
    "Mua sắm",
    "Di chuyển",
    "Tiện ích",
    "Giải trí",
    "Sức khỏe",
  ];
  // fixed amounts per month to ensure visible chart (oldest -> newest)
  const monthExpenses = [420000, 350000, 280000, 190000, 230000, 300000];
  for (let idx = 0; idx < 6; idx++) {
    const m = 5 - idx; // m counts backwards
    const d = new Date(now.getFullYear(), now.getMonth() - m, 10);
    const monthKey = d.toISOString().slice(0, 7);
    const total = monthExpenses[idx] || 200000;
    const a1 = Math.round(total * 0.6);
    const a2 = total - a1;
    const cat1 = categories[(idx + 1) % categories.length];
    const cat2 = categories[(idx + 2) % categories.length];
    demo.push({
      id: id++,
      name: `${cat1} tiêu dùng`,
      category: cat1,
      amount: -a1,
      date: `${monthKey}-05`,
    });
    demo.push({
      id: id++,
      name: `${cat2} mua sắm`,
      category: cat2,
      amount: -a2,
      date: `${monthKey}-15`,
    });
    // add income on alternating months
    if (idx % 2 === 0) {
      demo.push({
        id: id++,
        name: "Lương",
        category: "Thu nhập",
        amount: 12000000,
        date: `${monthKey}-01`,
      });
    }
  }
  localStorage.setItem("transactions", JSON.stringify(demo));
  return demo;
}

function exportCSV(rows = []) {
  if (!rows || !rows.length) return;
  const headers = Object.keys(rows[0]);
  const lines = [headers.join(",")];
  for (const r of rows) {
    const vals = headers.map((h) => {
      const v = r[h] == null ? "" : String(r[h]);
      // escape quotes
      return `"${v.replace(/"/g, '""')}"`;
    });
    lines.push(vals.join(","));
  }
  const csv = lines.join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `transactions_${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function Reports() {
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    const raw = localStorage.getItem("transactions");
    let items = [];
    if (raw) {
      try {
        items = JSON.parse(raw);
      } catch (e) {
        items = [];
      }
    }
    // If there are no items OR there are no transactions in the last 6 months, seed demo data.
    const now = new Date();
    const threshold = new Date(now.getFullYear(), now.getMonth() - 5, 1);
    const thresholdKey = threshold.toISOString().slice(0, 7);

    // robust parsing for stored dates
    function parseKey(d) {
      if (!d) return null;
      const s = String(d);
      if (/^\d{4}-\d{2}/.test(s)) return s.slice(0, 7);
      const dt = new Date(s);
      if (!isNaN(dt)) return dt.toISOString().slice(0, 7);
      return null;
    }

    const hasRecent =
      Array.isArray(items) &&
      items.some((t) => {
        const k = parseKey(t && t.date);
        if (!k) return false;
        return k >= thresholdKey;
      });

    if (!items || items.length === 0 || !hasRecent) {
      items = seedDemoTransactions();
      setTransactions(items);
      return;
    }

    // compute monthly totals from loaded items and if all are zero, reseed demo data
    const m = {};
    const now2 = new Date();
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now2.getFullYear(), now2.getMonth() - i, 1);
      m[d.toISOString().slice(0, 7)] = 0;
    }
    const parseKeyLocal = (d) => {
      if (!d) return null;
      const s = String(d);
      if (/^\d{4}-\d{2}/.test(s)) return s.slice(0, 7);
      const dt = new Date(s);
      if (!isNaN(dt)) return dt.toISOString().slice(0, 7);
      return null;
    };
    items.forEach((t) => {
      const k = parseKeyLocal(t && t.date);
      if (!k) return;
      if (m[k] === undefined) return;
      if (t.amount < 0) m[k] += Math.abs(t.amount);
    });

    const allZero = Object.values(m).every((v) => v === 0);
    if (allZero) {
      items = seedDemoTransactions();
    }

    setTransactions(items);
  }, []);

  // totals
  const now = new Date();
  const monthKey = now.toISOString().slice(0, 7);
  const yearKey = now.getFullYear();

  const totalMonth = useMemo(
    () =>
      transactions.reduce((s, t) => {
        if (!t.date) return s;
        if (!t.date.startsWith(monthKey)) return s;
        return s + (t.amount < 0 ? Math.abs(t.amount) : 0);
      }, 0),
    [transactions, monthKey]
  );

  const totalYear = useMemo(
    () =>
      transactions.reduce((s, t) => {
        if (!t.date) return s;
        if (!t.date.startsWith(String(yearKey))) return s;
        return s + (t.amount < 0 ? Math.abs(t.amount) : 0);
      }, 0),
    [transactions, yearKey]
  );

  const biggest = useMemo(() => {
    const neg = transactions.filter((t) => t.amount < 0);
    if (!neg.length) return null;
    return neg.sort((a, b) => Math.abs(b.amount) - Math.abs(a.amount))[0];
  }, [transactions]);

  // monthly data for last 6 months
  const monthly = useMemo(() => {
    const m = {};
    const now = new Date();
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const key = d.toISOString().slice(0, 7);
      m[key] = 0;
    }
    transactions.forEach((t) => {
      if (!t.date) return;
      const key = t.date.slice(0, 7);
      if (m[key] === undefined) return;
      if (t.amount < 0) m[key] += Math.abs(t.amount);
    });
    return Object.keys(m).map((k) => ({ x: k, y: m[k] }));
  }, [transactions]);

  // category breakdown
  const categories = useMemo(() => {
    const c = {};
    transactions.forEach((t) => {
      if (t.amount >= 0) return; // skip incomes
      const k = t.category || "Khác";
      c[k] = (c[k] || 0) + Math.abs(t.amount);
    });
    const arr = Object.keys(c)
      .map((k) => ({ category: k, value: c[k] }))
      .sort((a, b) => b.value - a.value);
    return arr;
  }, [transactions]);

  return (
    <div style={{ padding: 20 }}>
      <h2 style={{ fontSize: 24, fontWeight: 600, marginBottom: 6 }}>
        Báo cáo
      </h2>
      <p style={{ marginBottom: 20, color: "#555" }}>
        Thống kê chi tiêu, biểu đồ và xuất file báo cáo.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 20,
          marginBottom: 20,
        }}
      >
        <div className="card" style={{ padding: 20 }}>
          <h3 style={{ fontSize: 16, marginBottom: 8 }}>Tổng tháng này</h3>
          <div style={{ fontSize: 24, fontWeight: 700, color: "#e63946" }}>
            {totalMonth.toLocaleString("vi-VN")} đ
          </div>
        </div>

        <div className="card" style={{ padding: 20 }}>
          <h3 style={{ fontSize: 16, marginBottom: 8 }}>Tổng năm nay</h3>
          <div style={{ fontSize: 24, fontWeight: 700, color: "#1d3557" }}>
            {totalYear.toLocaleString("vi-VN")} đ
          </div>
        </div>

        <div className="card" style={{ padding: 20 }}>
          <h3 style={{ fontSize: 16, marginBottom: 8 }}>Khoản chi lớn nhất</h3>
          <div style={{ fontSize: 16, fontWeight: 700, color: "#457b9d" }}>
            {biggest ? (
              <div>
                {biggest.name} —{" "}
                {Math.abs(biggest.amount).toLocaleString("vi-VN")} đ
                <div style={{ color: "#777", fontSize: 13 }}>
                  {biggest.category}
                </div>
              </div>
            ) : (
              "—"
            )}
          </div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 20 }}>
        <div className="card" style={{ padding: 20 }}>
          <h3 style={{ marginBottom: 12, fontSize: 18 }}>
            Chi theo tháng (6 tháng gần nhất)
          </h3>
          <OverviewChart data={monthly} />
          <div
            style={{
              display: "flex",
              gap: 12,
              marginTop: 12,
              justifyContent: "space-between",
            }}
          >
            {monthly.map((m) => (
              <div key={m.x} style={{ textAlign: "center", minWidth: 60 }}>
                <div style={{ fontSize: 12, color: "#64748b" }}>
                  {m.x.slice(5)}
                </div>
                <div style={{ fontSize: 13, fontWeight: 700 }}>
                  {m.y.toLocaleString("vi-VN")} đ
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card" style={{ padding: 20 }}>
          <h3 style={{ marginBottom: 12, fontSize: 18 }}>
            Phân bổ theo danh mục
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {categories.length ? (
              categories.map((c) => {
                return (
                  <div
                    key={c.category}
                    style={{ display: "flex", alignItems: "center", gap: 12 }}
                  >
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 14, marginBottom: 6 }}>
                        {c.category}
                      </div>
                      <div
                        style={{
                          height: 8,
                          background: "#f1f5f9",
                          borderRadius: 6,
                        }}
                      >
                        <div
                          style={{
                            height: 8,
                            width: `${Math.min(
                              100,
                              (c.value / categories[0].value) * 100
                            )}%`,
                            background:
                              "linear-gradient(90deg,#e63946,#f97316)",
                            borderRadius: 6,
                          }}
                        />
                      </div>
                    </div>
                    <div
                      style={{
                        width: 110,
                        textAlign: "right",
                        fontWeight: 700,
                      }}
                    >
                      {c.value.toLocaleString("vi-VN")} đ
                    </div>
                  </div>
                );
              })
            ) : (
              <div>Chưa có dữ liệu</div>
            )}
          </div>
        </div>
      </div>

      <div className="card" style={{ padding: 20, marginTop: 20 }}>
        <h3 style={{ fontSize: 18, marginBottom: 12 }}>Xuất báo cáo</h3>
        <div style={{ display: "flex", gap: 12 }}>
          <button
            onClick={() => exportCSV(transactions)}
            style={{
              padding: "8px 16px",
              background: "#457b9d",
              color: "#fff",
              border: "none",
              borderRadius: 6,
              cursor: "pointer",
            }}
          >
            Xuất CSV
          </button>
          <button
            onClick={() => exportCSV(transactions)}
            style={{
              padding: "8px 16px",
              background: "#1d3557",
              color: "#fff",
              border: "none",
              borderRadius: 6,
              cursor: "pointer",
            }}
          >
            Xuất Excel (CSV)
          </button>
          <button
            onClick={() => exportCSV(transactions)}
            style={{
              padding: "8px 16px",
              background: "#e63946",
              color: "#fff",
              border: "none",
              borderRadius: 6,
              cursor: "pointer",
            }}
          >
            Xuất PDF (CSV)
          </button>
        </div>
      </div>
    </div>
  );
}

export default Reports;
