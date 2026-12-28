import React, { useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import Sidebar from './Sidebar';

const ROUTE_TITLES = {
  '/admin/dashboard': 'Dashboard',
  '/admin/medicines': 'All Medicines',
  '/admin/medicines/add': 'Add Medicine',
  '/admin/medicines/low-stock': 'Low Stock Alerts',
  '/admin/orders': 'Orders & Rx',
  '/admin/refills': '30-Day Refills',
  '/admin/license': 'Store & License',
};


const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('aarogya_admin_auth');
    navigate('/', { replace: true });
  };

  return (
    <div className="min-h-screen w-full bg-slate-50 flex">
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onLogout={handleLogout}
        badges={{ lowStock: 2, pendingOrders: 2 }}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden px-2.5 py-1.5 rounded-lg border border-slate-300 text-slate-700 text-sm cursor-pointer"
            >
              Menu
            </button>
            <h1 className="text-lg font-bold text-slate-900">
              {ROUTE_TITLES[pathname] || 'Admin Panel'}
            </h1>
          </div>
          <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
            Pharmacist: Siddhi Pandey
          </span>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
          <Outlet />
        </main>

                  <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 px-4 sm:px-6 py-4 shrink-0">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3 text-xs">
            {/* Left: Store Identity */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 text-slate-300">
              <span className="inline-flex items-center gap-1.5 font-bold text-white">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                AarogyaPlus
              </span>
              <span className="text-slate-600">•</span>
              <span>Ramya Medical Store</span>
              <span className="hidden sm:inline text-slate-600">|</span>
              <span className="hidden sm:inline text-slate-400">
                Pharmacist: Siddhi Pandey
              </span>
            </div>

            {/* Center: Copyright */}
            <p className="text-[11px] text-slate-500">
              © {new Date().getFullYear()} Internal Admin Portal • All rights reserved
            </p>

            {/* Right: Branded Credit */}
            <div className="flex items-center gap-2">
              <span className="text-[11px] text-slate-400">Powered by</span>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 font-bold tracking-wide shadow-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Kiamini Solution Pvt Ltd
              </span>
            </div>
          </div>
        </footer>
   

      </div>

      
    </div>
  );
};

export default AdminLayout;
