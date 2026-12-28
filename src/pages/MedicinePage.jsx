import React, { useState, useMemo, useEffect, useRef } from 'react';

const INITIAL_MEDICINES = [
  { id: 1, name: 'Dolo 650 Tablet', salt: 'Paracetamol 650mg', category: 'Fever & Pain', price: 30, stock: 48, rxRequired: false },
  { id: 2, name: 'Pan-D Capsule PR', salt: 'Pantoprazole + Domperidone', category: 'Stomach & Digestion', price: 192, stock: 22, rxRequired: true },
  { id: 3, name: 'Glycomet-GP 1', salt: 'Glimepiride + Metformin', category: 'Diabetes Care', price: 138, stock: 6, rxRequired: true },
  { id: 4, name: 'Telma 40 Tablet', salt: 'Telmisartan 40mg', category: 'Cardiac & BP', price: 220, stock: 15, rxRequired: true },
  { id: 5, name: 'Shelcal 500 Tablet', salt: 'Calcium + Vitamin D3', category: 'Vitamins & Immunity', price: 130, stock: 0, rxRequired: false },
];

const EMPTY_FORM = {
  name: '',
  salt: '',
  category: 'Fever & Pain',
  price: '',
  stock: '',
  rxRequired: false,
};

const MedicinesPage = ({ mode = 'all' }) => {
  const [medicines, setMedicines] = useState(INITIAL_MEDICINES);
  const [stockFilter, setStockFilter] = useState(mode === 'low' ? 'low' : 'all');
  const [searchTerm, setSearchTerm] = useState('');
  const [newMed, setNewMed] = useState(EMPTY_FORM);
  const [addedNotice, setAddedNotice] = useState('');

  const nameInputRef = useRef(null);

  useEffect(() => {
    if (mode === 'low') {
      setStockFilter('low');
    } else if (mode === 'all') {
      setStockFilter('all');
    } else if (mode === 'add') {
      setStockFilter('all');
      nameInputRef.current?.focus();
    }
  }, [mode]);

  const filtered = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return medicines.filter((m) => {
      const matchesFilter =
        stockFilter === 'all' ||
        (stockFilter === 'low' && m.stock > 0 && m.stock <= 8) ||
        (stockFilter === 'out' && m.stock === 0);

      const matchesQuery =
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.salt.toLowerCase().includes(q) ||
        m.category.toLowerCase().includes(q);

      return matchesFilter && matchesQuery;
    });
  }, [medicines, stockFilter, searchTerm]);

  const handleAdd = (e) => {
    e.preventDefault();
    if (!newMed.name.trim() || !newMed.price) return;

    const addedName = newMed.name.trim();
    setMedicines((prev) => [
      {
        id: Date.now(),
        name: addedName,
        salt: newMed.salt.trim() || 'Generic Composition',
        category: newMed.category,
        price: Math.max(0, Number(newMed.price) || 0),
        stock: Math.max(0, Number(newMed.stock) || 0),
        rxRequired: newMed.rxRequired,
      },
      ...prev,
    ]);

    setNewMed(EMPTY_FORM);
    setAddedNotice(`"${addedName}" inventory mein add ho gaya.`);
    setTimeout(() => setAddedNotice(''), 2500);
  };

  const adjustStock = (id, delta) => {
    setMedicines((prev) =>
      prev.map((m) =>
        m.id === id ? { ...m, stock: Math.max(0, m.stock + delta) } : m
      )
    );
  };

  const deleteMed = (id) => {
    setMedicines((prev) => prev.filter((m) => m.id !== id));
  };

  const showAddForm = mode !== 'low';

  return (
    <div className="space-y-6">
      {showAddForm && (
        <form
          onSubmit={handleAdd}
          className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <h2 className="text-base font-bold text-slate-900">+ Add New Medicine</h2>
            {addedNotice && (
              <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
                {addedNotice}
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
            <input
              ref={nameInputRef}
              type="text"
              required
              value={newMed.name}
              onChange={(e) => setNewMed({ ...newMed, name: e.target.value })}
              placeholder="Medicine Name"
              className="px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
            <input
              type="text"
              value={newMed.salt}
              onChange={(e) => setNewMed({ ...newMed, salt: e.target.value })}
              placeholder="Salt Composition"
              className="px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
            <select
              value={newMed.category}
              onChange={(e) => setNewMed({ ...newMed, category: e.target.value })}
              className="px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option>Fever &amp; Pain</option>
              <option>Stomach &amp; Digestion</option>
              <option>Diabetes Care</option>
              <option>Cardiac &amp; BP</option>
              <option>Vitamins &amp; Immunity</option>
            </select>
            <input
              type="number"
              required
              min="0"
              value={newMed.price}
              onChange={(e) => setNewMed({ ...newMed, price: e.target.value })}
              placeholder="Sale Price (₹)"
              className="px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
            <input
              type="number"
              required
              min="0"
              value={newMed.stock}
              onChange={(e) => setNewMed({ ...newMed, stock: e.target.value })}
              placeholder="Stock Qty"
              className="px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
            <button
              type="submit"
              className="py-2 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold transition-colors cursor-pointer"
            >
              Add Stock
            </button>
          </div>

          <label className="mt-3 inline-flex items-center gap-2 text-xs font-medium text-slate-600 cursor-pointer">
            <input
              type="checkbox"
              checked={newMed.rxRequired}
              onChange={(e) => setNewMed({ ...newMed, rxRequired: e.target.checked })}
              className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
            />
            Prescription required (Rx)
          </label>
        </form>
      )}

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: 'All' },
              { id: 'low', label: 'Low Stock' },
              { id: 'out', label: 'Out of Stock' },
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setStockFilter(f.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  stockFilter === f.id
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search medicine..."
            className="w-full sm:w-64 px-3.5 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="text-xs uppercase text-slate-500 border-b border-slate-200">
              <tr>
                <th className="py-2.5 pr-4">Medicine</th>
                <th className="py-2.5 pr-4">Category</th>
                <th className="py-2.5 pr-4">Price</th>
                <th className="py-2.5 pr-4">Stock</th>
                <th className="py-2.5">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-sm text-slate-500">
                    Is filter ya search ke liye koi medicine nahi mili.
                  </td>
                </tr>
              ) : (
                filtered.map((med) => (
                  <tr key={med.id}>
                    <td className="py-3 pr-4">
                      <div className="flex items-center gap-2">
                        <p className="font-bold text-slate-900">{med.name}</p>
                        {med.rxRequired && (
                          <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-50 text-amber-700 border border-amber-200">
                            Rx
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-500">{med.salt}</p>
                    </td>
                    <td className="py-3 pr-4 text-xs text-slate-600">{med.category}</td>
                    <td className="py-3 pr-4 font-semibold text-slate-900">₹{med.price}</td>
                    <td className="py-3 pr-4">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => adjustStock(med.id, -1)}
                          className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-slate-200 font-bold cursor-pointer"
                        >
                          −
                        </button>
                        <span
                          className={`min-w-[2.2rem] text-center font-bold ${
                            med.stock === 0
                              ? 'text-rose-600'
                              : med.stock <= 8
                              ? 'text-amber-600'
                              : 'text-slate-900'
                          }`}
                        >
                          {med.stock}
                        </span>
                        <button
                          type="button"
                          onClick={() => adjustStock(med.id, 1)}
                          className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100 font-bold cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    </td>
                    <td className="py-3">
                      <button
                        type="button"
                        onClick={() => deleteMed(med.id)}
                        className="text-xs font-semibold text-rose-600 hover:underline cursor-pointer"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default MedicinesPage;
