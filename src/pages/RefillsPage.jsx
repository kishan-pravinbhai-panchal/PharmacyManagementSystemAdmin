import React from 'react';

const WHATSAPP_DEFAULT = '919876543210';

const REFILLS = [
  { id: 'REF-1', customer: 'Sunita Devi', phone: '919876543210', medicine: 'Glycomet-GP 1', nextDue: 'In 3 days' },
  { id: 'REF-2', customer: 'Ramesh Gupta', phone: '919876543210', medicine: 'Telma 40 Tablet', nextDue: 'Today' },
];

const RefillsPage = () => {
  const getRefillUrl = (ref) => {
    const text = `Namaste ${ref.customer}, aapki 30-day refill reminder: ${ref.medicine} (${ref.nextDue}). Kya main order pack kar doon? - Ramya Medical Store`;
    return `https://wa.me/${ref.phone || WHATSAPP_DEFAULT}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-3">
      <h2 className="text-base font-bold text-slate-900 mb-2">30-Day Auto-Refill Queue</h2>
      {REFILLS.map((ref) => (
        <div
          key={ref.id}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200/80"
        >
          <div>
            <p className="text-sm font-bold text-slate-900">
              {ref.customer} • {ref.medicine}
            </p>
            <p className="text-xs text-slate-500">Due: {ref.nextDue}</p>
          </div>
          <a
            href={getRefillUrl(ref)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold"
          >
            Send Reminder
          </a>
        </div>
      ))}
    </div>
  );
};

export default RefillsPage;
