import React, { useMemo, useState, useEffect } from 'react';
import TopBar from './components/TopBar.jsx';
import ExpenseForm from './components/ExpenseForm.jsx';
import ExpenseList from './components/ExpenseList.jsx';
import Summary from './components/Summary.jsx';

function useLocalStorage(key, initialValue) {
  const [state, setState] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(state));
    } catch {}
  }, [key, state]);

  return [state, setState];
}

function App() {
  const [expenses, setExpenses] = useLocalStorage('expenses', []);
  const [query, setQuery] = useState('');
  const [month, setMonth] = useState('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const now = new Date();
    return expenses.filter((e) => {
      const matchesQuery = q
        ? e.title.toLowerCase().includes(q) || (e.note || '').toLowerCase().includes(q)
        : true;
      const matchesMonth = month === 'all'
        ? true
        : (new Date(e.date).getMonth() === parseInt(month)) && (new Date(e.date).getFullYear() === now.getFullYear());
      return matchesQuery && matchesMonth;
    });
  }, [expenses, query, month]);

  const addExpense = (exp) => setExpenses((prev) => [exp, ...prev]);
  const deleteExpense = (id) => setExpenses((prev) => prev.filter((e) => e.id !== id));

  const months = [
    'Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'
  ];

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <TopBar title="My Expense Tracker" />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        <Summary expenses={filtered} />

        <ExpenseForm onAdd={addExpense} />

        <section className="rounded-xl border border-gray-200 bg-white p-4 sm:p-6 shadow-sm">
          <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between mb-4">
            <h2 className="text-base font-semibold text-gray-900">Expenses</h2>
            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search title or note..."
                className="w-full sm:w-64 rounded-md border-gray-300 focus:border-indigo-500 focus:ring-indigo-500"
              />
              <select
                value={month}
                onChange={(e) => setMonth(e.target.value)}
                className="w-full sm:w-40 rounded-md border-gray-300 focus:border-indigo-500 focus:ring-indigo-500"
              >
                <option value="all">All months</option>
                {months.map((m, i) => (
                  <option key={m} value={i}>{m}</option>
                ))}
              </select>
            </div>
          </div>

          <ExpenseList expenses={filtered} onDelete={deleteExpense} />
        </section>
      </main>
    </div>
  );
}

export default App;
