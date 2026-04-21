import { useState } from 'react';
import { Search } from 'lucide-react';

const equipment = [
  { name: 'Portable Ventilator', category: 'Critical Care', stock: 12, status: 'Low' },
  { name: 'ECG Machine 12-Lead', category: 'Cardiology', stock: 45, status: 'Good' },
  { name: 'Defibrillator AED', category: 'Emergency', stock: 28, status: 'Good' },
  { name: 'Blood Gas Analyzer', category: 'Diagnostics', stock: 8, status: 'Low' },
  { name: 'Infusion Pump IV', category: 'General Ward', stock: 55, status: 'Good' },
  { name: 'Pulse Oximeter', category: 'Monitoring', stock: 34, status: 'Good' },
  { name: 'Syringe Pump', category: 'ICU', stock: 10, status: 'Low' },
  { name: 'Patient Monitor', category: 'Monitoring', stock: 22, status: 'Good' },
  { name: 'Nebulizer Portable', category: 'Respiratory', stock: 40, status: 'Good' },
  { name: 'Suction Machine', category: 'Surgery', stock: 6, status: 'Low' },
];

export default function Inventory() {
  const [query, setQuery] = useState('');

  const filtered = equipment.filter(
    (e) =>
      e.name.toLowerCase().includes(query.toLowerCase()) ||
      e.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="p-6 md:p-10 max-w-6xl">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Inventory</h1>

      {/* Search */}
      <div className="relative mb-6 max-w-md">
        <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Search equipment or category…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/50"
        />
      </div>

      {/* Table */}
      <div className="rounded-2xl border border-gray-200 dark:border-gray-800 overflow-hidden bg-white dark:bg-gray-900 shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-800 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                <th className="px-6 py-3">Equipment Name</th>
                <th className="px-6 py-3">Category</th>
                <th className="px-6 py-3">Stock</th>
                <th className="px-6 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item, i) => (
                <tr
                  key={i}
                  className="border-b last:border-0 border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
                >
                  <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">{item.name}</td>
                  <td className="px-6 py-4 text-gray-500 dark:text-gray-400">{item.category}</td>
                  <td className="px-6 py-4 text-gray-700 dark:text-gray-300">{item.stock}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        item.status === 'Good'
                          ? 'bg-green-100 text-green-700 dark:bg-green-500/10 dark:text-green-400'
                          : 'bg-red-100 text-red-700 dark:bg-red-500/10 dark:text-red-400'
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-6 py-10 text-center text-gray-400">
                    No equipment found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
