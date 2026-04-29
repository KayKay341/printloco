'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Mock data for customer's orders
    setOrders([
      {
        id: 'job_1',
        serviceCategory: 'DESIGN',
        description: 'Need a modern minimalist logo for a tech startup.',
        status: 'ASSIGNED',
        price: 15000,
        estimatedDays: 3,
        createdAt: new Date().toISOString(),
        assignedFreelancer: { user: { name: 'John Freelancer' } }
      }
    ]);

    setLoading(false);
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-12 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold text-gray-900">My Hired Projects</h1>
          <Link href="/" className="text-sm font-medium text-indigo-600 hover:text-indigo-500">
            ← Dashboard
          </Link>
        </div>

        {orders.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-gray-300">
            <p className="text-gray-500 mb-4">You haven't hired anyone yet.</p>
            <Link href="/make-request" className="inline-flex items-center px-6 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all">
              Post a Request
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order: any) => (
              <div key={order.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="px-2 py-0.5 bg-indigo-50 text-indigo-600 text-[10px] font-bold uppercase tracking-wider rounded">
                          {order.serviceCategory}
                        </span>
                        <h2 className="text-lg font-bold text-gray-900">Order #{order.id.split('_')[1]}</h2>
                      </div>
                      <p className="text-sm text-gray-500 mt-1">Freelancer: {order.assignedFreelancer?.user?.name || 'Searching...'}</p>
                    </div>
                    <span className="px-2.5 py-1 bg-blue-50 text-blue-700 rounded-full text-[10px] font-black uppercase tracking-wider">
                      {order.status}
                    </span>
                  </div>

                  <p className="text-sm text-gray-700 mb-6">{order.description}</p>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                    <div className="flex space-x-6">
                      <div>
                        <p className="text-[10px] text-gray-400 uppercase font-bold">Budget</p>
                        <p className="text-sm font-semibold text-gray-900">${(order.price / 100).toFixed(2)}</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-gray-400 uppercase font-bold">Timeline</p>
                        <p className="text-sm font-semibold text-gray-900">{order.estimatedDays} Days</p>
                      </div>
                    </div>
                    <Link href={`/order-confirmation/${order.id}`} className="text-xs font-bold text-indigo-600 hover:text-indigo-700">
                      View Details →
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
