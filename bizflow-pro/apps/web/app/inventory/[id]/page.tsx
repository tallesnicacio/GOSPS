'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '../../../context/AuthContext';
import { useParams } from 'next/navigation';
import Link from 'next/link';

export default function ProductDetailsPage() {
    const { user } = useAuth();
    const params = useParams();
    const [product, setProduct] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (user && params?.id) {
            fetch(`http://localhost:3001/inventory/products/${params.id}`, {
                headers: { Authorization: `Bearer ${user.token}` },
            })
                .then((res) => res.json())
                .then((data) => {
                    setProduct(data);
                    setLoading(false);
                })
                .catch((err) => {
                    console.error(err);
                    setLoading(false);
                });
        }
    }, [user, params?.id]);

    if (loading) return <div className="p-8">Loading product details...</div>;
    if (!product) return <div className="p-8">Product not found.</div>;

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="mb-8">
                <Link href="/inventory" className="text-indigo-600 hover:text-indigo-900 mb-4 inline-block">
                    &larr; Back to Inventory
                </Link>
                <h1 className="text-3xl font-bold text-gray-900">{product.name}</h1>
                <p className="text-gray-500 mt-2">Material: {product.materialType}</p>
            </div>

            <div className="space-y-8">
                <h2 className="text-xl font-semibold text-gray-900">Bundles & Slabs</h2>
                {product.bundles.length === 0 ? (
                    <p className="text-gray-500">No bundles found for this product.</p>
                ) : (
                    <div className="grid grid-cols-1 gap-6">
                        {product.bundles.map((bundle: any) => (
                            <div key={bundle.id} className="bg-white shadow overflow-hidden sm:rounded-lg">
                                <div className="px-4 py-5 sm:px-6 bg-gray-50">
                                    <h3 className="text-lg leading-6 font-medium text-gray-900">
                                        Block Number: {bundle.blockNumber}
                                    </h3>
                                    <p className="mt-1 max-w-2xl text-sm text-gray-500">
                                        {bundle.slabs.length} Slabs
                                    </p>
                                </div>
                                <div className="border-t border-gray-200">
                                    <ul className="divide-y divide-gray-200">
                                        {bundle.slabs.map((slab: any) => (
                                            <li key={slab.id} className="px-4 py-4 sm:px-6">
                                                <div className="flex items-center justify-between">
                                                    <div className="text-sm font-medium text-indigo-600 truncate">
                                                        {slab.length} x {slab.width} x {slab.thickness} cm
                                                    </div>
                                                    <div className="ml-2 flex-shrink-0 flex">
                                                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${slab.status === 'AVAILABLE' ? 'bg-green-100 text-green-800' :
                                                                slab.status === 'SOLD' ? 'bg-red-100 text-red-800' :
                                                                    slab.status === 'RESERVED' ? 'bg-yellow-100 text-yellow-800' :
                                                                        'bg-gray-100 text-gray-800'
                                                            }`}>
                                                            {slab.status}
                                                        </span>
                                                    </div>
                                                </div>
                                                <div className="mt-2 sm:flex sm:justify-between">
                                                    <div className="sm:flex">
                                                        <p className="flex items-center text-sm text-gray-500">
                                                            Net Area: {slab.netArea} m²
                                                        </p>
                                                        <p className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0 sm:ml-6">
                                                            Gross Area: {slab.grossArea} m²
                                                        </p>
                                                    </div>
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
