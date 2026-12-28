import React, { useState } from 'react';

const WHATSAPP_DEFAULT = '919876543210';

const INITIAL_ORDERS = [
  { id: 'ORD-1042', customer: 'Rahul Verma', phone: '919876543210', items: 'Dolo 650 (x2), Pan-D (x1)', total: 282, status: 'Pending' },
  { id: 'RX-88412', customer: 'Sunita Devi', phone: '919876543210', items: 'rx_sunita.jpg (Rx Upload)', total: 0, status: 'Pending' },
  { id: 'ORD-1039', customer: 'Amit Tiwari', phone: '919876543210', items: 'Telma 40 (x1)', total: 246, status: 'Packed' },
  { id: 'ORD-1035', customer: 'Priya Singh', phone: '919876543210', items: 'Limcee (x3)', total: 81, status: 'Delivered' },
];

const OrdersPage = () => {
  const [orders, setOrders] = useState(INITIAL_ORDERS);

  const updateStatus = (id, status) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
  };

  const getWhatsAppUrl = (order) => {
    const text = [
      `Namaste ${order.customer}, Ramya Medical Store Update:`,
      `Order/Rx ID: ${order.id}`,
      `Items: ${order.items}`,
      `Status: ${order.status}`,
      order.total > 0 ? `Amount: ₹${order.total}` : 'Prescription verified by pharmacist.',
    ].join('\n');
    return `https://wa.me/${order.phone || WHATSAPP_DEFAULT}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="text-xs uppercase text-slate-500 border-b border-slate-200">
          <tr>
            <th className="py-2.5 pr-4">ID</th>
            <th className="py-2.5 pr-4">Customer</th>
            <th className="py-2.5 pr-4">Items / Rx</th>
            <th className="py-2.5 pr-4">Status</th>
            <th className="py-2.5">WhatsApp</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {orders.map((order) => (
            <tr key={order.id}>
              <td className="py-3 pr-4 font-bold text-slate-900">{order.id}</td>
              <td className="py-3 pr-4 text-slate-800">{order.customer}</td>
              <td className="py-3 pr-4 text-xs text-slate-600">{order.items}</td>
              <td className="py-3 pr-4">
                <select
                  value={order.status}
                  onChange={(e) => updateStatus(order.id, e.target.value)}
                  className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-semibold"
                >
                  <option value="Pending">Pending</option>
                  <option value="Packed">Packed</option>
                  <option value="Delivered">Delivered</option>
                </select>
              </td>
              <td className="py-3">
                <a
                  href={getWhatsAppUrl(order)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block px-3 py-1.5 rounded-lg bg-[#25D366] hover:bg-[#1ebe5d] text-white text-xs font-bold"
                >
                  Send Update
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default OrdersPage;
