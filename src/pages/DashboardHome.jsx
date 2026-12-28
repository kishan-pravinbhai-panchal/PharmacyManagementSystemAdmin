import React from 'react';
import { Link } from 'react-router-dom';

const STATS = [
  { label: 'Total SKUs', value: '5', style: 'border-slate-200 text-slate-900' },
  { label: 'Low Stock (<= 8)', value: '1', style: 'border-amber-200 text-amber-700' },
  { label: 'Out of Stock', value: '1', style: 'border-rose-200 text-rose-700' },
  { label: 'Pending Orders / Rx', value: '2', style: 'border-emerald-200 text-emerald-700' },
];

const RECENT_ORDERS = [
  { id: 'ORD-1042', customer: 'Rahul Verma', items: 'Dolo 650 (x2), Pan-D (x1)', status: 'Pending' },
  { id: 'RX-88412', customer: 'Sunita Devi', items: 'rx_sunita.jpg (Rx Upload)', status: 'Pending' },
  { id: 'ORD-1039', customer: 'Amit Tiwari', items: 'Telma 40 (x1)', status: 'Packed' },
];

const LOW_STOCK_ITEMS = [
  { name: 'Glycomet-GP 1', category: 'Diabetes Care', status: '6 left', urgent: false },
  { name: 'Shelcal 500 Tablet', category: 'Vitamins & Immunity', status: 'Out of Stock', urgent: true },
];

const DashboardHome = () => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {STATS.map((s) => (
          <div key={s.label} className={`p-5 rounded-2xl bg-white border shadow-sm ${s.style}`}>
            <p className="text-xs font-medium opacity-80">{s.label}</p>
            <p className="text-2xl font-extrabold mt-1">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold text-slate-900">Recent Orders &amp; Rx</h2>
            <Link to="/admin/orders" className="text-xs font-semibold text-emerald-700 hover:underline">
              Open Queue →
            </Link>
          </div>
          <div className="space-y-3">
            {RECENT_ORDERS.map((o) => (
              <div key={o.id} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
                <div>
                  <p className="text-sm font-bold text-slate-900">{o.id} • {o.customer}</p>
                  <p className="text-xs text-slate-500">{o.items}</p>
                </div>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700">
                  {o.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold text-slate-900">Restock Needed</h2>
            <Link to="/admin/medicines" className="text-xs font-semibold text-emerald-700 hover:underline">
              View Stock →
            </Link>
          </div>
          <div className="space-y-3">
            {LOW_STOCK_ITEMS.map((m) => (
              <div key={m.name} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
                <div>
                  <p className="text-sm font-bold text-slate-900">{m.name}</p>
                  <p className="text-xs text-slate-500">{m.category}</p>
                </div>
                <span
                  className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                    m.urgent ? 'bg-rose-50 text-rose-700' : 'bg-amber-50 text-amber-700'
                  }`}
                >
                  {m.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;
