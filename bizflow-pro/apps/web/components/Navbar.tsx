'use client';

import Link from 'next/link';
import { useAuth } from '../context/AuthContext';
import { usePathname } from 'next/navigation';

export default function Navbar() {
    const { user, logout } = useAuth();
    const pathname = usePathname();

    if (!user) return null;

    const isActive = (path: string) => pathname === path ? 'bg-indigo-700' : '';

    return (
        <nav className="bg-indigo-600 text-white shadow-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center">
                        <Link href="/" className="text-xl font-bold">
                            BizFlow Pro
                        </Link>
                        <div className="ml-10 flex items-baseline space-x-4">
                            <Link
                                href="/"
                                className={`px-3 py-2 rounded-md text-sm font-medium hover:bg-indigo-500 ${isActive('/')}`}
                            >
                                Dashboard
                            </Link>
                            <Link
                                href="/inventory"
                                className={`px-3 py-2 rounded-md text-sm font-medium hover:bg-indigo-500 ${isActive('/inventory')}`}
                            >
                                Inventory
                            </Link>
                            <Link
                                href="/import"
                                className={`px-3 py-2 rounded-md text-sm font-medium hover:bg-indigo-500 ${isActive('/import')}`}
                            >
                                Import Wizard
                            </Link>
                            <Link
                                href="/customers"
                                className={`px-3 py-2 rounded-md text-sm font-medium hover:bg-indigo-500 ${isActive('/customers')}`}
                            >
                                Customers
                            </Link>
                            <Link
                                href="/orders"
                                className={`px-3 py-2 rounded-md text-sm font-medium hover:bg-indigo-500 ${isActive('/orders')}`}
                            >
                                Orders
                            </Link>
                        </div>
                    </div>
                    <div>
                        <button
                            onClick={logout}
                            className="px-3 py-2 rounded-md text-sm font-medium bg-red-600 hover:bg-red-700"
                        >
                            Logout
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
}
