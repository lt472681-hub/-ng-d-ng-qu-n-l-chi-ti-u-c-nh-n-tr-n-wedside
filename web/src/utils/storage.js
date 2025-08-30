const KEY = "expenses_v1";

export function loadExpenses() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch (err) {
    console.error("Failed to load expenses", err);
    return [];
  }
}

export function saveExpenses(list) {
  try {
    localStorage.setItem(KEY, JSON.stringify(list || []));
  } catch (err) {
    console.error("Failed to save expenses", err);
  }
}
