import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';

const MENU_GROUPS = [
  {
    id: 'medicines',
    title: 'Medicines & Stock',
    children: [
      { to: '/admin/medicines', label: 'All Medicines' },
      { to: '/admin/medicines/add', label: 'Add Medicine' },
      { to: '/admin/medicines/low-stock', label: 'Low Stock Alerts', badgeKey: 'lowStock' },
    ],
  },
  {
    id: 'orders',
    title: 'Orders & Rx',
    children: [
      { to: '/admin/orders', label: 'All Orders & Rx', badgeKey: 'pendingOrders' },
      { to: '/admin/refills', label: '30-Day Refills' },
    ],
  },
  {
    id: 'store',
    title: 'Store Management',
    children: [
      { to: '/admin/license', label: 'Store & License' },
    ],
  },
];

const Sidebar = ({ isOpen, onClose, onLogout, badges = {} }) => {
  const { pathname } = useLocation();
  // Default mein 'medicines' group open rakha hai (null karoge to sab band rahenge)
  const [openGroup, setOpenGroup] = useState('medicines');

  const toggleGroup = (id) => {
    setOpenGroup((prev) => (prev === id ? null : id));
  };

  return (
    <>
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-slate-950/60 lg:hidden"
        />
      )}

      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-72 bg-slate-900 text-slate-300 flex flex-col border-r border-slate-800 transition-transform duration-200 ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Brand Header */}
        <div className="h-16 px-5 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white font-extrabold text-xl flex items-center justify-center">
              +
            </div>
            <div className="leading-tight">
              <p className="text-sm font-bold text-white">AarogyaPlus</p>
              <p className="text-[11px] text-emerald-400">Ramya Medical Store</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="lg:hidden w-8 h-8 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3.5 py-5 space-y-2 overflow-y-auto">
          {/* 1. First Direct Link: Dashboard */}
          <NavLink
            to="/admin/dashboard"
            onClick={onClose}
            className={({ isActive }) =>
              `flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-bold transition-colors ${
                isActive
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-slate-200 hover:bg-slate-800 hover:text-white'
              }`
            }
          >
            <span className="w-2 h-2 rounded-full bg-current" />
            Admin Dashboard
          </NavLink>

          {/* 2. Collapsible Groups (Click par open/close) */}
          <div className="pt-2 space-y-1">
            {MENU_GROUPS.map((group) => {
              const isExpanded = openGroup === group.id;
              const isChildActive = group.children.some((c) => pathname === c.to);

              return (
                <div key={group.id}>
                  <button
                    type="button"
                    onClick={() => toggleGroup(group.id)}
                    className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                      isExpanded || isChildActive
                        ? 'text-white bg-slate-800/70'
                        : 'text-slate-400 hover:bg-slate-800/50 hover:text-white'
                    }`}
                  >
                    <span>{group.title}</span>
                    <span className="text-xs opacity-80">
                      {isExpanded ? '▾' : '▸'}
                    </span>
                  </button>

                  {isExpanded && (
                    <div className="mt-1 ml-4 pl-3 border-l border-slate-700/80 space-y-1">
                      {group.children.map((child) => {
                        const count = child.badgeKey ? badges[child.badgeKey] || 0 : 0;

                        return (
                          <NavLink
                            key={child.to}
                            to={child.to}
                            onClick={onClose}
                            className={({ isActive }) =>
                              `flex items-center justify-between px-3 py-2 rounded-lg text-xs font-semibold transition-colors ${
                                isActive
                                  ? 'bg-emerald-600/20 text-emerald-400'
                                  : 'text-slate-400 hover:bg-slate-800 hover:text-slate-100'
                              }`
                            }
                          >
                            <span>{child.label}</span>
                            {count > 0 && (
                              <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-amber-500/20 text-amber-300">
                                {count}
                              </span>
                            )}
                          </NavLink>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-slate-800">
          <button
            type="button"
            onClick={onLogout}
            className="w-full py-2.5 rounded-xl bg-rose-500/15 hover:bg-rose-600 text-rose-300 hover:text-white border border-rose-500/30 text-xs font-semibold transition-colors cursor-pointer"
          >
            Logout
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
