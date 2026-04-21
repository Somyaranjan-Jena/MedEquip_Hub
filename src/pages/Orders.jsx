import { useState } from 'react';
import { Send, CheckCircle } from 'lucide-react';

export default function Orders() {
  const [form, setForm] = useState({ name: '', quantity: '', notes: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setForm({ name: '', quantity: '', notes: '' });
    setTimeout(() => setSubmitted(false), 3000);
  };

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  return (
    <div className="p-6 md:p-10 max-w-2xl">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">Request Equipment</h1>
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-8">Submit a new equipment order request (demo mode)</p>

      {/* Success alert */}
      {submitted && (
        <div className="flex items-center gap-3 mb-6 px-5 py-3 rounded-xl bg-green-50 dark:bg-green-500/10 text-green-700 dark:text-green-400 text-sm font-medium">
          <CheckCircle size={18} />
          Request submitted successfully!
        </div>
      )}

      {/* Form card */}
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-sm p-6 space-y-5"
      >
        {/* Equipment Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
            Equipment Name
          </label>
          <input
            type="text"
            required
            value={form.name}
            onChange={update('name')}
            placeholder="e.g. Portable Ventilator"
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
        </div>

        {/* Quantity */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
            Quantity
          </label>
          <input
            type="number"
            required
            min="1"
            value={form.quantity}
            onChange={update('quantity')}
            placeholder="1"
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
        </div>

        {/* Notes */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
            Notes / Reason
          </label>
          <textarea
            rows={4}
            value={form.notes}
            onChange={update('notes')}
            placeholder="Reason for the request…"
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm text-gray-900 dark:text-white placeholder-gray-400 resize-none focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-primary hover:bg-primary-dark text-white text-sm font-medium transition-colors"
        >
          <Send size={16} />
          Submit Request
        </button>
      </form>
    </div>
  );
}
