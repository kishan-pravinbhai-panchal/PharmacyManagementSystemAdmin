import React from 'react';

const DETAILS = [
  { label: 'Store', value: 'Ramya Medical Store', highlight: false },
  { label: 'Pharmacist', value: 'Siddhi Pandey', highlight: false },
  { label: 'Form 20', value: 'RLF20UP2026007474', highlight: true },
  { label: 'Form 21', value: 'RLF21UP2026007463', highlight: true },
  { label: 'Valid Until', value: '30 Mar 2031', highlight: false },
];

const LicensePage = () => {
  return (
    <div className="max-w-2xl bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
      <h2 className="text-base font-bold text-slate-900 mb-4">
        Official Pharmacy License Details
      </h2>
      <dl className="divide-y divide-slate-100 text-sm">
        {DETAILS.map((row) => (
          <div key={row.label} className="py-2.5 flex justify-between">
            <dt className="text-slate-500">{row.label}</dt>
            <dd
              className={
                row.highlight
                  ? 'font-bold text-emerald-700'
                  : 'font-semibold text-slate-900'
              }
            >
              {row.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
};

export default LicensePage;
