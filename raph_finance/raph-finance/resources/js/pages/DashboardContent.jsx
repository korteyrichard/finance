import React from 'react';
import { Link } from '@inertiajs/react';

const menuItems = [
    { icon: '👤', label: 'Users', url: '/dashboard/users', color: 'bg-blue-500' },
    { icon: '👥', label: 'Clients', url: '/dashboard/clients', color: 'bg-green-500' },
    { icon: '💳', label: 'Loans', url: '/dashboard/loans', color: 'bg-purple-500' },
    { icon: '💰', label: 'Payments', url: '/dashboard/payments', color: 'bg-orange-500' },
];

export default function DashboardContent() {
    return (
        <div className="p-6">
            <h1 className="text-3xl font-bold mb-6 text-gray-800 dark:text-white">
                Welcome to your Dashboard
            </h1>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {menuItems.map((item, index) => (
                    <Link key={index} href={item.url}>
                        <div className={`${item.color} rounded-xl p-6 text-white hover:shadow-lg transform hover:scale-105 transition-all duration-200 cursor-pointer`}>
                            <div className="flex flex-col items-center text-center">
                                <span className="text-4xl mb-3">{item.icon}</span>
                                <h3 className="text-xl font-semibold">{item.label}</h3>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
            
            <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
                    <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">Recent Activity</h3>
                    <p className="text-gray-600 dark:text-gray-400">No recent activity to display.</p>
                </div>
                
                <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
                    <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">Quick Stats</h3>
                    <p className="text-gray-600 dark:text-gray-400">Statistics will be displayed here.</p>
                </div>
            </div>
        </div>
    );
}
