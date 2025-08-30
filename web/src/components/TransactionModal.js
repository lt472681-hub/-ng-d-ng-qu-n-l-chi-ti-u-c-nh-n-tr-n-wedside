import React, { useState } from "react";
import "./TransactionModal.css";

export default function TransactionModal({ isOpen, onClose }) {
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));

  if (!isOpen) return null;

  const submit = (e) => {
    e.preventDefault();
    // For now just close modal. Integration with state can be added later.
    onClose();
  };

  return (
    <div className="tx-modal-overlay">
      <div className="tx-modal">
        <h3 className="tx-title">Thêm giao dịch</h3>
        <form onSubmit={submit} className="tx-form">
          <label>
            Tên
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="tx-input"
            />
          </label>
          <label>
            Số tiền
            <input
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="tx-input"
            />
          </label>
          <label>
            Danh mục
            <input
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="tx-input"
            />
          </label>
          <label>
            Ngày
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="tx-input"
            />
          </label>
          <div className="tx-actions">
            <button type="button" className="tx-btn-cancel" onClick={onClose}>
              Hủy
            </button>
            <button type="submit" className="tx-btn-save">
              Lưu
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
