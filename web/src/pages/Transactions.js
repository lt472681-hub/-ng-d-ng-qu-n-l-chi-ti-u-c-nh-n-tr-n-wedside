import React, { useState } from "react";
import TransactionList from "../components/TransactionList";
import TransactionModal from "../components/TransactionModal";
import "./Transactions.css";

function Transactions() {
  const [transactions] = useState([
    {
      id: 1,
      name: "Mua cà phê",
      category: "Ăn uống",
      amount: -50000,
      date: "2025-08-25",
    },
    {
      id: 2,
      name: "Lương tháng 8",
      category: "Thu nhập",
      amount: 8000000,
      date: "2025-08-01",
    },
    {
      id: 3,
      name: "Đi siêu thị",
      category: "Mua sắm",
      amount: -1200000,
      date: "2025-08-20",
    },
  ]);

  const [open, setOpen] = useState(false);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">📒 Giao dịch</h2>

      <div className="transactions-card">
        <div className="transactions-header">
          <div className="transactions-title">Danh sách giao dịch</div>
          <button className="btn-add" onClick={() => setOpen(true)}>
            + Thêm giao dịch
          </button>
        </div>
        <div className="transactions-body">
          <TransactionList transactions={transactions} />
        </div>
      </div>

      {open && (
        <TransactionModal isOpen={open} onClose={() => setOpen(false)} />
      )}
    </div>
  );
}

export default Transactions;
