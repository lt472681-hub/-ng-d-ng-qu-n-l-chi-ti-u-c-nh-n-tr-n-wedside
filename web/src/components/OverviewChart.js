import React from "react";
import "./OverviewChart.css";

// Small, self-contained SVG line chart with gradient and tooltip placeholder.
export default function OverviewChart({ data = [] }) {
  // data: [{ x: '2025-08-01', y: 100000 }, ...]
  if (!data || data.length === 0) {
    return (
      <div className="overview-empty">
        <div className="overview-empty-inner">
          <p className="overview-empty-title">
            Biểu đồ chi tiêu theo thời gian
          </p>
          <p className="overview-empty-desc">
            Chưa có dữ liệu để hiển thị biểu đồ. Hãy thêm giao dịch để xem phân
            tích.
          </p>
        </div>
      </div>
    );
  }

  // normalize to 0..1 for plotting
  const values = data.map((d) => d.y);
  const max = Math.max(...values);
  const min = Math.min(...values);
  const range = max - min || 1;

  const points = data
    .map((d, i) => {
      const x = (i / (data.length - 1)) * 100;
      const y = 100 - ((d.y - min) / range) * 100;
      return `${x},${y}`;
    })
    .join(" ");

  // area path
  const areaPath = `M0,100 L${points} L100,100 Z`;
  const linePath = `M${points}`;

  return (
    <div className="overview-chart">
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="overview-svg"
      >
        <defs>
          <linearGradient id="g1" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#60a5fa" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={areaPath} fill="url(#g1)" />
        <path
          d={linePath}
          fill="none"
          stroke="#1e40af"
          strokeWidth="0.8"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      </svg>
      <div className="overview-footer">
        <div className="overview-legend">
          Tổng:{" "}
          <strong>
            {values.reduce((a, b) => a + b, 0).toLocaleString("vi-VN")} ₫
          </strong>
        </div>
      </div>
    </div>
  );
}
