import React from 'react';
import { Trash2 } from 'lucide-react';

function formatCurrency(n) {
  return n.toLocaleString(undefined, { style: 'currency', currency: 'USD' });
}

function ExpenseList({ expenses, onDelete }) {
  if (!expenses.length) {
    return (
      <div className="rounded-xl border border-dashed border-gray-300 p-8 text-center text-gray-500 bg-white">
        No expenses yet. Add your first one above.
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-gray-200 overflow-hidden bg-white">
      <div className="grid grid-cols-12 gap-2 px-4 py-2 text-xs font-medium text-gray-500 bg-gray-50">
        <div className="col-span-4 sm:col-span-5">Title</div>
        <div className="col-span-3 sm:col-span-2">Category</div>
        <div className="col-span-3 sm:col-span-2">Date</div>
        <div className="col-span-2 sm:col-span-2 text-right pr-1">Amount</div>
      </div>
      <ul className="divide-y divide-gray-200">
        {expenses.map((e) => (
          <li key={e.id} className="grid grid-cols-12 gap-2 items-center px-4 py-3 text-sm">
            <div className="col-span-4 sm:col-span-5">
              <div className="font-medium text-gray-900">{e.title}</div>
              {e.note ? (
                <div className="text-xs text-gray-500 mt-0.5">{e.note}</div>
              ) : null}
            </div>
            <div className="col-span-3 sm:col-span-2">
              <span className="inline-flex items-center rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-700">
                {e.category}
              </span>
            </div>
            <div className="col-span-3 sm:col-span-2 text-gray-600">
              {new Date(e.date).toLocaleDateString()}
            </div>
            <div className="col-span-2 sm:col-span-2 flex items-center justify-end gap-3">
              <div className="font-semibold text-gray-900">{formatCurrency(e.amount)}</div>
              <button
                type="button"
                onClick={() => onDelete(e.id)}
                className="rounded-md p-2 text-gray-500 hover:text-red-600 hover:bg-red-50"
                aria-label="Delete"
                title="Delete"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ExpenseList;
