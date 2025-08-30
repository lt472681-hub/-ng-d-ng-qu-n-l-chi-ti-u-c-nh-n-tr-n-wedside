import React, { useEffect, useState } from "react";

function ExpenseForm({ onAdd, editing, onUpdate, onCancel }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");

  useEffect(() => {
    if (editing) {
      setTitle(editing.title || "");
      setAmount(editing.amount != null ? editing.amount : "");
      setCategory(editing.category || "");
    } else {
      setTitle("");
      setAmount("");
      setCategory("");
    }
  }, [editing]);

  function submit(e) {
    e.preventDefault();
    const amt = parseFloat(amount);
    if (!title || Number.isNaN(amt)) return;

    const payload = {
      title,
      amount: amt,
      category,
      date: new Date().toISOString(),
    };
    if (editing) {
      onUpdate(editing.id, payload);
    } else {
      onAdd(payload);
    }
    setTitle("");
    setAmount("");
    setCategory("");
  }

  return (
    <form className="expense-form" onSubmit={submit}>
      <h2>{editing ? "Chỉnh sửa chi tiêu" : "Thêm chi tiêu"}</h2>
      <label>
        Mục:
        <input value={title} onChange={(e) => setTitle(e.target.value)} />
      </label>
      <label>
        Số tiền:
        <input value={amount} onChange={(e) => setAmount(e.target.value)} />
      </label>
      <label>
        Danh mục:
        <input value={category} onChange={(e) => setCategory(e.target.value)} />
      </label>
      <div className="buttons">
        <button type="submit" className="btn btn-primary">
          {editing ? "Lưu" : "Thêm"}
        </button>
        {editing && (
          <button type="button" className="btn btn-ghost" onClick={onCancel}>
            Hủy
          </button>
        )}
      </div>
    </form>
  );
}

export default ExpenseForm;
