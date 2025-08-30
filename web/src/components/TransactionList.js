import React from "react";

export default function TransactionList({ transactions = [] }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <table className="w-full">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-3 text-left">Ngày</th>
            <th className="p-3 text-left">Tên</th>
            <th className="p-3 text-left">Danh mục</th>
            <th className="p-3 text-right">Số tiền</th>
          </tr>
        </thead>
        <tbody>
          {transactions.length ? (
            transactions.map((t) => (
              <tr key={t.id} className="border-b hover:bg-gray-50 transition">
                <td className="p-3">{t.date}</td>
                <td className="p-3">{t.name}</td>
                <td className="p-3">{t.category}</td>
                <td
                  className={`p-3 text-right font-medium ${
                    t.amount < 0 ? "text-red-500" : "text-green-600"
                  }`}
                >
                  {t.amount.toLocaleString("vi-VN")} ₫
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4" className="p-6 text-center text-gray-500">
                Chưa có giao dịch
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
