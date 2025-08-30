import React, { useEffect, useState } from "react";
import ExpenseForm from "./ExpenseForm";
import ExpenseList from "./ExpenseList";
import AIHelper from "./AIHelper";
import ExpenseChart from "./ExpenseChart";
import ExpenseCategoryChart from "./ExpenseCategoryChart";
import { loadExpenses, saveExpenses } from "../utils/storage";
import "./ExpenseManager.css";

function ExpenseManager() {
  const [expenses, setExpenses] = useState([]);
  const [editing, setEditing] = useState(null);

  useEffect(() => {
    const data = loadExpenses();
    setExpenses(data);
  }, []);

  useEffect(() => {
    saveExpenses(expenses);
  }, [expenses]);

  function addExpense(exp) {
    setExpenses((prev) => [{ ...exp, id: Date.now().toString() }, ...prev]);
  }

  function updateExpense(id, updated) {
    setExpenses((prev) =>
      prev.map((e) => (e.id === id ? { ...e, ...updated } : e))
    );
    setEditing(null);
  }

  function removeExpense(id) {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  }

  return (
    <div className="expense-manager">
      <div className="left">
        <ExpenseForm
          onAdd={addExpense}
          onUpdate={updateExpense}
          editing={editing}
          onCancel={() => setEditing(null)}
        />
        <AIHelper expenses={expenses} />
      </div>
      <div className="right">
        <ExpenseList
          expenses={expenses}
          onEdit={(e) => setEditing(e)}
          onDelete={removeExpense}
        />
        <ExpenseChart expenses={expenses} />
        <ExpenseCategoryChart expenses={expenses} />
      </div>
    </div>
  );
}

export default ExpenseManager;
