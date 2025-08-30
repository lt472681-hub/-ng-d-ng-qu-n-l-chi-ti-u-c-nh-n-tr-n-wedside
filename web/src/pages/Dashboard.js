import React, { useEffect, useState } from "react";
import OverviewChart from "../components/OverviewChart";

function Dashboard() {
  const [transactions, setTransactions] = useState([]);
  const [dailyData, setDailyData] = useState([]);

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

    // seed demo transactions if none
    if (!items || items.length === 0) {
      items = [
        {
          id: 1,
          name: "Cà phê sáng",
          category: "Ăn uống",
          amount: -30000,
          date: "2025-08-25",
        },
        {
          id: 2,
          name: "Ăn trưa",
          category: "Ăn uống",
          amount: -70000,
          date: "2025-08-25",
        },
        {
          id: 3,
          name: "Siêu thị",
          category: "Mua sắm",
          amount: -450000,
          date: "2025-08-22",
        },
        {
          id: 4,
          name: "Lương",
          category: "Thu nhập",
          amount: 12000000,
          date: "2025-08-01",
        },
        {
          id: 5,
          name: "Xăng xe",
          category: "Đi lại",
          amount: -150000,
          date: "2025-08-20",
        },
        {
          id: 6,
          name: "Thanh toán",
          category: "Dịch vụ",
          amount: -90000,
          date: "2025-08-18",
        },
      ];
      localStorage.setItem("transactions", JSON.stringify(items));
    }

    setTransactions(items);
  }, []);

  useEffect(() => {
    if (!transactions || transactions.length === 0) return setDailyData([]);
    // group expenses by date (only negative amounts)
    const map = {};
    transactions.forEach((t) => {
      const d = t.date || new Date().toISOString().slice(0, 10);
      const val = t.amount || 0;
      if (!map[d]) map[d] = 0;
      // for chart show absolute expense amount (ignore incomes)
      map[d] += val < 0 ? Math.abs(val) : 0;
    });
    const arr = Object.keys(map)
      .sort()
      .map((k) => ({ x: k, y: map[k] }));
    setDailyData(arr);
  }, [transactions]);

  // compute total expenses for current month and top 3 expense transactions
  const now = new Date();
  const month = now.toISOString().slice(0, 7); // YYYY-MM
  const totalMonth = transactions.reduce((s, t) => {
    if (!t.date) return s;
    if (t.date.slice(0, 7) !== month) return s;
    return s + (t.amount < 0 ? Math.abs(t.amount) : 0);
  }, 0);

  const top3 = transactions
    .filter((t) => t.amount < 0)
    .sort((a, b) => Math.abs(b.amount) - Math.abs(a.amount))
    .slice(0, 3);

  return (
    <div style={{ padding: 20 }}>
      <h2 style={{ marginBottom: 20, fontSize: 24, fontWeight: 600 }}>
        Tổng quan chi tiêu
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr",
          gap: 20,
          alignItems: "flex-start",
        }}
      >
        {/* Biểu đồ */}
        <div className="card" style={{ padding: 20 }}>
          <h3 style={{ marginBottom: 12, fontSize: 18 }}>Phân tích chi tiêu</h3>
          <OverviewChart data={dailyData} />
        </div>

        {/* Bảng tổng quan */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div className="card" style={{ padding: 20 }}>
            <h3 style={{ fontSize: 18, marginBottom: 8 }}>
              Tổng chi tháng này
            </h3>
            <div style={{ fontSize: 28, fontWeight: 700, color: "#e63946" }}>
              {totalMonth.toLocaleString("vi-VN")} đ
            </div>
          </div>

          <div className="card" style={{ padding: 20 }}>
            <h3 style={{ fontSize: 18, marginBottom: 8 }}>Top 3 khoản chi</h3>
            <ol style={{ paddingLeft: 20, lineHeight: 1.6 }}>
              {top3.length ? (
                top3.map((t) => (
                  <li key={t.id}>
                    {t.name} — {Math.abs(t.amount).toLocaleString("vi-VN")} đ
                  </li>
                ))
              ) : (
                <>
                  <li>—</li>
                  <li>—</li>
                  <li>—</li>
                </>
              )}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
