import React, { useMemo, useState, useRef } from "react";
import './ExpenseChart.css';

function floorToBin(date, res) {
  const d = new Date(date);
  if (Number.isNaN(d.getTime())) return null;
  if (res === "hour") {
    d.setMinutes(0, 0, 0);
    return d;
  }
  if (res === "day") {
    d.setHours(0, 0, 0, 0);
    return d;
  }
  // month
  d.setDate(1);
  d.setHours(0, 0, 0, 0);
  return d;
}

function formatBin(date, res) {
  const d = new Date(date);
  if (res === "hour") return d.toLocaleString();
  if (res === "day") return d.toLocaleDateString();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}

function aggregateByTime(expenses = [], resolution = "day") {
  const map = new Map();
  for (const e of expenses) {
    const dt = floorToBin(e.date || e.createdAt || new Date(), resolution);
    if (!dt) continue;
    const key = dt.getTime();
    map.set(key, (map.get(key) || 0) + Number(e.amount || 0));
  }
  const arr = Array.from(map.entries()).map(([k, v]) => ({ ts: Number(k), total: v }));
  arr.sort((a, b) => a.ts - b.ts);
  return arr;
}

// Line chart showing totals over time; resolution: hour/day/month
function ExpenseChart({ expenses = [] }) {
  const [resolution, setResolution] = useState("day");
  const [hover, setHover] = useState(null); // {x,y,ts,total,clientX,clientY}
  const svgRef = useRef(null);

  const series = useMemo(() => aggregateByTime(expenses, resolution), [expenses, resolution]);
  const values = series.map((s) => s.total);
  const max = Math.max(1, ...values);

  const width = 900;
  const height = 260;
  const padding = { left: 48, right: 16, top: 20, bottom: 46 };

  const points = series.map((s, i) => {
    const x = padding.left + (i / Math.max(1, series.length - 1)) * (width - padding.left - padding.right);
    const y = padding.top + (1 - s.total / max) * (height - padding.top - padding.bottom);
    return { x, y, ts: s.ts, total: s.total };
  });

  // utility: create smooth path using Catmull-Rom to Bezier conversion
  function catmullRom2bezier(points) {
    if (points.length === 0) return '';
    if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;
    const d = [];
    for (let i = 0; i < points.length; i++) {
      const p0 = points[i - 1] || points[i];
      const p1 = points[i];
      const p2 = points[i + 1] || p1;
      const p3 = points[i + 2] || p2;
      if (i === 0) {
        d.push(`M ${p1.x} ${p1.y}`);
      }
      // calculate control points
      const cp1x = p1.x + (p2.x - p0.x) / 6;
      const cp1y = p1.y + (p2.y - p0.y) / 6;
      const cp2x = p2.x - (p3.x - p1.x) / 6;
      const cp2y = p2.y - (p3.y - p1.y) / 6;
      d.push(`C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${p2.x} ${p2.y}`);
    }
    return d.join(' ');
  }

  const linePath = catmullRom2bezier(points);
  // area path: linePath + down to bottom + close
  const areaPath = points.length ? `${linePath} L ${padding.left + (width - padding.left - padding.right)} ${height - padding.bottom} L ${padding.left} ${height - padding.bottom} Z` : '';

  function handleMove(e) {
    if (!svgRef.current || points.length === 0) return;
    const rect = svgRef.current.getBoundingClientRect();
    const clientX = e.clientX;
    const clientY = e.clientY;
    const svgX = clientX - rect.left;
    // find nearest point by x
    let nearest = null;
    let minDist = Infinity;
    for (const p of points) {
      const d = Math.abs(p.x - svgX);
      if (d < minDist) { minDist = d; nearest = p; }
    }
    if (nearest) setHover({ ...nearest, clientX, clientY });
  }

  function handleLeave() { setHover(null); }

  return (
    <div className="expense-chart card" style={{ marginTop: 12, position: 'relative' }}>
      <div className="chart-header">
        <h3>Biểu đồ chi tiêu theo thời gian</h3>
        <div className="chart-controls">
          <button className={`btn ${resolution === "hour" ? "btn-primary" : "btn-ghost"}`} onClick={() => setResolution("hour")}>Giờ</button>
          <button className={`btn ${resolution === "day" ? "btn-primary" : "btn-ghost"}`} onClick={() => setResolution("day")}>Ngày</button>
          <button className={`btn ${resolution === "month" ? "btn-primary" : "btn-ghost"}`} onClick={() => setResolution("month")}>Tháng</button>
        </div>
      </div>

      {series.length === 0 ? (
        <div className="no-data">Chưa có dữ liệu để hiển thị biểu đồ.</div>
      ) : (
        <svg ref={svgRef} viewBox={`0 0 ${width} ${height}`} width="100%" preserveAspectRatio="xMidYMid meet" onMouseMove={handleMove} onMouseLeave={handleLeave}>
          <defs>
            <linearGradient id="grad" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#60a5fa" stopOpacity="0.04" />
            </linearGradient>
            <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="6" stdDeviation="10" floodColor="#2563eb" floodOpacity="0.06" />
            </filter>
          </defs>

          {/* y axis grid and labels */}
          {[0, 0.25, 0.5, 0.75, 1].map((t) => {
            const y = padding.top + (1 - t) * (height - padding.top - padding.bottom);
            const val = Math.round(t * max);
            return (
              <g key={t} className="grid-row">
                <line x1={padding.left} x2={width - padding.right} y1={y} y2={y} />
                <text x={padding.left - 10} y={y + 4} className="y-label">{val}</text>
              </g>
            );
          })}

          {/* area under curve */}
          <path d={areaPath} fill="url(#grad)" filter="url(#shadow)" />

          {/* smooth line */}
          <path d={linePath} fill="none" stroke="#2563eb" strokeWidth={3} strokeLinejoin="round" strokeLinecap="round" />

          {/* points (small) */}
          {points.map((p) => (
            <circle key={p.ts} cx={p.x} cy={p.y} r={3.5} fill="#fff" stroke="#2563eb" strokeWidth={1.8} />
          ))}

          {/* x labels */}
          {points.map((p, idx) => {
            const show = idx === 0 || idx === points.length - 1 || idx % Math.ceil(points.length / 6) === 0;
            return show ? (
              <text key={p.ts} x={p.x} y={height - 12} className="x-label">{formatBin(p.ts, resolution)}</text>
            ) : null;
          })}
        </svg>
      )}

      {/* Tooltip overlay */}
      {hover && (
        <div className="chart-tooltip" style={{ left: hover.clientX, top: hover.clientY - 20 }}>
          <div className="tt-value">{hover.total}</div>
          <div className="tt-date">{formatBin(hover.ts, resolution)}</div>
        </div>
      )}
    </div>
  );
}

export default ExpenseChart;
