import React from "react";
import "./Wallets.css";

function Wallets() {
  const wallets = [
    { id: 1, name: "💵 Tiền mặt", balance: 2500000 },
    { id: 2, name: "🏦 Ngân hàng", balance: 15000000 },
    { id: 3, name: "💳 Thẻ tín dụng", balance: -3000000 },
  ];

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">💰 Ví / Tài khoản</h2>

      <div className="wallets-card">
        <div className="wallets-card-header">
          <div className="wallets-title">Danh sách ví</div>
          <button className="btn-add-wallet">+ Thêm ví</button>
        </div>
        <div className="wallets-card-body">
          <table className="w-full wallets-table">
            <thead>
              <tr className="bg-gray-100 text-left">
                <th className="p-3">Tên ví</th>
                <th className="p-3 text-right">Số dư</th>
              </tr>
            </thead>
            <tbody>
              {wallets.map((w) => (
                <tr key={w.id} className="border-b hover:bg-gray-50 transition">
                  <td className="p-3">{w.name}</td>
                  <td
                    className={`p-3 text-right font-medium ${
                      w.balance < 0 ? "text-red-500" : "text-green-600"
                    }`}
                  >
                    {w.balance.toLocaleString("vi-VN")} ₫
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Wallets;
