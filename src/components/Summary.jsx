import React, { useMemo } from 'react';
import { BarChart3 } from 'lucide-react';

function formatCurrency(n) {
  return n.toLocaleString(undefined, { style: 'currency', currency: 'USD' });
}

function Summary({ expenses }) {
  const { total, byCategory, thisMonth } = useMemo(() => {
    const total = expenses.reduce((acc, e) => acc + e.amount, 0);
    const map = new Map();
    for (const e of expenses) {
      map.set(e.category, (map.get(e.category) || 0) + e.amount);
    }
    const byCategory = Array.from(map.entries())
      .map(([name, amount]) => ({ name, amount }))
      .sort((a, b) => b.amount - a.amount)
      .slice(0, 5);

    const now = new Date();
    const thisMonth = expenses
      .filter((e) => {
        const d = new Date(e.date);
        return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
      })
      .reduce((acc, e) => acc + e.amount, 0);

    return { total, byCategory, thisMonth };
  }, [expenses]);

  return (
    <section className="rounded-xl border border-gray-200 bg-white p-4 sm:p-6 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-semibold text-gray-900">Summary</h2>
        <BarChart3 className="h-5 w-5 text-indigo-600" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-lg bg-indigo-50 p-4">
          <div className="text-sm text-indigo-700">Total Spent</div>
          <div className="text-2xl font-bold text-indigo-900">{formatCurrency(total)}</div>
        </div>
        <div className="rounded-lg bg-emerald-50 p-4">
          <div className="text-sm text-emerald-700">This Month</div>
          <div className="text-2xl font-bold text-emerald-900">{formatCurrency(thisMonth)}</div>
        </div>
        <div className="rounded-lg bg-amber-50 p-4">
          <div className="text-sm text-amber-700">Entries</div>
          <div className="text-2xl font-bold text-amber-900">{expenses.length}</div>
        </div>
      </div>

      <div className="mt-6">
        <h3 className="text-sm font-medium text-gray-700 mb-2">Top Categories</h3>
        {byCategory.length === 0 ? (
          <div className="text-sm text-gray-500">No data yet.</div>
        ) : (
          <ul className="space-y-2">
            {byCategory.map((c) => (
              <li key={c.name} className="flex items-center justify-between">
                <span className="text-gray-700">{c.name}</span>
                <span className="font-semibold text-gray-900">{formatCurrency(c.amount)}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

export default Summary;
