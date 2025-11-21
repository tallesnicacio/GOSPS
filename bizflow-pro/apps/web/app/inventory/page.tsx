'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';

export default function InventoryPage() {
    const { user } = useAuth();
    const [products, setProducts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (user) {
            fetch('http://localhost:3001/inventory/products', {
                headers: { Authorization: `Bearer ${user.token}` },
            })
                .then((res) => res.json())
                .then((data) => {
                    setProducts(data);
                    setLoading(false);
                })
                .catch((err) => {
                    console.error(err);
                    setLoading(false);
                });
        }
    }, [user]);

    if (loading) return <div className="p-8">Loading inventory...</div>;

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-gray-900">Inventory</h1>
                <a
                    href="/import"
                    className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
                >
                    Import Stock
                </a>
            </div>

            <div className="bg-white shadow overflow-hidden sm:rounded-md">
                <ul className="divide-y divide-gray-200">
                    {products.map((product) => (
                        <li key={product.id}>
                            <div className="px-4 py-4 sm:px-6">
                                <div className="flex items-center justify-between">
                                    <a href={`/inventory/${product.id}`} className="text-lg leading-6 font-medium text-indigo-600 truncate hover:underline">
                                        {product.name}
                                    </a>
                                    <div className="ml-2 flex-shrink-0 flex">
                                        <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                                            {product.materialType}
                                        </span>
                                    </div>
                                </div>
                                <div className="mt-2 sm:flex sm:justify-between">
                                    <div className="sm:flex">
                                        <p className="flex items-center text-sm text-gray-500">
                                            Bundles: {product.bundles.length}
                                        </p>
                                        <p className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0 sm:ml-6">
                                            Total Slabs: {product.bundles.reduce((acc: number, b: any) => acc + b.slabs.length, 0)}
                                        </p>
                                    </div>
                                </div>
                                {/* Expandable details could go here */}
                                <div className="mt-4">
                                    <h4 className="text-sm font-medium text-gray-900">Bundles</h4>
                                    <ul className="mt-2 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                                        {product.bundles.map((bundle: any) => (
                                            <li key={bundle.id} className="bg-gray-50 rounded-md p-3 text-sm">
                                                <p className="font-semibold">Block: {bundle.blockNumber}</p>
                                                <p className="text-gray-500">{bundle.slabs.length} Slabs</p>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
