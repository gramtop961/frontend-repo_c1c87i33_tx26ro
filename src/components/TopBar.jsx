import React from 'react';
import { Wallet, Settings } from 'lucide-react';

function TopBar({ title }) {
  return (
    <header className="sticky top-0 z-20 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60 border-b border-gray-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-lg bg-indigo-600 text-white flex items-center justify-center shadow">
            <Wallet className="h-5 w-5" />
          </div>
          <h1 className="text-lg sm:text-xl font-semibold text-gray-900">{title}</h1>
        </div>
        <button type="button" className="inline-flex items-center gap-2 rounded-md border border-gray-200 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 active:bg-gray-100">
          <Settings className="h-4 w-4" />
          Settings
        </button>
      </div>
    </header>
  );
}

export default TopBar;
