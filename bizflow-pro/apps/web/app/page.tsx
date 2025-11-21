'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState({ products: 0, bundles: 0, slabs: 0 });

  useEffect(() => {
    if (user) {
      fetch('http://localhost:3001/inventory/stats', {
        headers: { Authorization: `Bearer ${user.token}` },
      })
        .then((res) => res.json())
        .then((data) => setStats(data))
        .catch((err) => console.error(err));
    }
  }, [user]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <dt className="text-sm font-medium text-gray-500 truncate">Total Products</dt>
            <dd className="mt-1 text-3xl font-semibold text-indigo-600">{stats.products}</dd>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <dt className="text-sm font-medium text-gray-500 truncate">Total Bundles</dt>
            <dd className="mt-1 text-3xl font-semibold text-indigo-600">{stats.bundles}</dd>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <dt className="text-sm font-medium text-gray-500 truncate">Total Slabs</dt>
            <dd className="mt-1 text-3xl font-semibold text-indigo-600">{stats.slabs}</dd>
          </div>
        </div>
      </div>

      <div className="mt-12">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <a href="/import" className="block p-6 bg-white border border-gray-200 rounded-lg shadow hover:bg-gray-50">
            <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900">Import Data</h5>
            <p className="font-normal text-gray-700">Upload CSV or Excel files to quickly populate your inventory.</p>
          </a>
          <a href="/inventory" className="block p-6 bg-white border border-gray-200 rounded-lg shadow hover:bg-gray-50">
            <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900">View Inventory</h5>
            <p className="font-normal text-gray-700">Browse and manage your products, bundles, and slabs.</p>
          </a>
        </div>
      </div>
    </div>
  );
}
