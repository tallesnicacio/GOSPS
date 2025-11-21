'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '../../../context/AuthContext';
import { useRouter } from 'next/navigation';

export default function CreateOrderPage() {
    const { user } = useAuth();
    const router = useRouter();
    const [customers, setCustomers] = useState<any[]>([]);
    const [slabs, setSlabs] = useState<any[]>([]);
    const [selectedCustomer, setSelectedCustomer] = useState('');
    const [selectedSlabs, setSelectedSlabs] = useState<string[]>([]);
    const [prices, setPrices] = useState<{ [key: string]: number }>({});

    useEffect(() => {
        if (user) {
            // Fetch Customers
            fetch('http://localhost:3001/customers', {
                headers: { Authorization: `Bearer ${user.token}` },
            })
                .then((res) => res.json())
                .then(setCustomers);

            // Fetch Available Slabs
            fetch('http://localhost:3001/inventory/slabs', {
                headers: { Authorization: `Bearer ${user.token}` },
            })
                .then((res) => res.json())
                .then((data) => {
                    // Filter only AVAILABLE slabs
                    setSlabs(data.filter((s: any) => s.status === 'AVAILABLE'));
                });
        }
    }, [user]);

    const handleSlabToggle = (slabId: string) => {
        if (selectedSlabs.includes(slabId)) {
            setSelectedSlabs(selectedSlabs.filter((id) => id !== slabId));
            const newPrices = { ...prices };
            delete newPrices[slabId];
            setPrices(newPrices);
        } else {
            setSelectedSlabs([...selectedSlabs, slabId]);
            setPrices({ ...prices, [slabId]: 0 });
        }
    };

    const handlePriceChange = (slabId: string, price: number) => {
        setPrices({ ...prices, [slabId]: price });
    };

    const handleSubmit = async () => {
        if (!selectedCustomer || selectedSlabs.length === 0) return;

        const items = selectedSlabs.map((slabId) => ({
            slabId,
            price: prices[slabId] || 0,
        }));

        const res = await fetch('http://localhost:3001/orders', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${user.token}`,
            },
            body: JSON.stringify({
                customerId: selectedCustomer,
                items,
            }),
        });

        if (res.ok) {
            router.push('/orders');
        }
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-8">Create New Order</h1>

            <div className="space-y-8">
                {/* Customer Selection */}
                <div>
                    <label className="block text-lg font-medium text-gray-700 mb-2">Select Customer</label>
                    <select
                        className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
                        value={selectedCustomer}
                        onChange={(e) => setSelectedCustomer(e.target.value)}
                    >
                        <option value="">Choose a customer...</option>
                        {customers.map((c) => (
                            <option key={c.id} value={c.id}>
                                {c.name}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Slab Selection */}
                <div>
                    <label className="block text-lg font-medium text-gray-700 mb-2">Select Slabs</label>
                    <div className="bg-white shadow overflow-hidden sm:rounded-md max-h-96 overflow-y-auto">
                        <ul className="divide-y divide-gray-200">
                            {slabs.map((slab) => (
                                <li key={slab.id} className="px-4 py-4 flex items-center justify-between hover:bg-gray-50">
                                    <div className="flex items-center">
                                        <input
                                            type="checkbox"
                                            className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                                            checked={selectedSlabs.includes(slab.id)}
                                            onChange={() => handleSlabToggle(slab.id)}
                                        />
                                        <div className="ml-3">
                                            <p className="text-sm font-medium text-gray-900">
                                                {slab.bundle.product.name} - Block {slab.bundle.blockNumber}
                                            </p>
                                            <p className="text-sm text-gray-500">
                                                {slab.length}x{slab.width}x{slab.thickness} cm
                                            </p>
                                        </div>
                                    </div>
                                    {selectedSlabs.includes(slab.id) && (
                                        <div className="flex items-center">
                                            <span className="mr-2 text-sm text-gray-500">Price: $</span>
                                            <input
                                                type="number"
                                                className="w-24 border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                                value={prices[slab.id] || ''}
                                                onChange={(e) => handlePriceChange(slab.id, Number(e.target.value))}
                                                placeholder="0.00"
                                            />
                                        </div>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Summary */}
                <div className="bg-gray-50 p-4 rounded-md">
                    <div className="flex justify-between text-lg font-bold">
                        <span>Total:</span>
                        <span>${Object.values(prices).reduce((a, b) => a + b, 0).toFixed(2)}</span>
                    </div>
                </div>

                <div className="flex justify-end">
                    <button
                        onClick={handleSubmit}
                        disabled={!selectedCustomer || selectedSlabs.length === 0}
                        className="px-6 py-3 bg-green-600 text-white font-medium rounded-md hover:bg-green-700 disabled:bg-gray-400"
                    >
                        Create Order
                    </button>
                </div>
            </div>
        </div>
    );
}
