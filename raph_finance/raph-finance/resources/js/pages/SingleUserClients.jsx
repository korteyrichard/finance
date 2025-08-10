import React, { useState, useEffect } from 'react';
import { usePage } from '@inertiajs/react';
import { useSelector } from 'react-redux';

export default function SingleUserClients() {
    const { userId } = usePage().props;
    const [clients, setClients] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // Mock data for now - in real app this would come from server
    useEffect(() => {
        // Simulate loading
        setLoading(true);
        setTimeout(() => {
            setClients([
                {
                    id: 1,
                    firstName: 'Alice',
                    lastName: 'Johnson',
                    dateOfBirth: '1990-05-15',
                    gender: 'Female',
                    address: '123 Main St, City',
                    phone: '123-456-7890',
                    email: 'alice@example.com',
                    idNumber: 'ID123456'
                },
                {
                    id: 2,
                    firstName: 'Bob',
                    lastName: 'Wilson',
                    dateOfBirth: '1985-08-22',
                    gender: 'Male',
                    address: '456 Oak Ave, Town',
                    phone: '098-765-4321',
                    email: 'bob@example.com',
                    idNumber: 'ID789012'
                }
            ]);
            setLoading(false);
        }, 1000);
    }, [userId]);

    const formatDate = (dateString) => {
        if (!dateString) return '';
        try {
            const date = new Date(dateString);
            if (isNaN(date.getTime())) return dateString;
            return date.toISOString().split('T')[0];
        } catch (e) {
            return dateString;
        }
    };

    if (loading) {
        return (
            <div className="p-6 flex justify-center items-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                <span className="ml-2 text-gray-600 dark:text-gray-300">Loading clients...</span>
            </div>
        );
    }

    if (error) {
        return (
            <div className="p-6">
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
                    {error}
                </div>
            </div>
        );
    }

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
                Client Information
            </h1>
            
            {clients.length === 0 ? (
                <div className="bg-blue-100 border border-blue-400 text-blue-700 px-4 py-3 rounded">
                    No clients found for this user.
                </div>
            ) : (
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="min-w-full">
                            <thead className="bg-gray-50 dark:bg-gray-700">
                                <tr>
                                    <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                                        First Name
                                    </th>
                                    <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                                        Last Name
                                    </th>
                                    <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                                        Date of Birth
                                    </th>
                                    <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                                        Gender
                                    </th>
                                    <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                                        Address
                                    </th>
                                    <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                                        Phone
                                    </th>
                                    <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                                        Email
                                    </th>
                                    <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                                        ID Number
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200 dark:divide-gray-600">
                                {clients.map((client, index) => (
                                    <tr key={index} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                                        <td className="py-3 px-4 text-sm text-gray-900 dark:text-white">
                                            {client.firstName}
                                        </td>
                                        <td className="py-3 px-4 text-sm text-gray-500 dark:text-gray-300">
                                            {client.lastName}
                                        </td>
                                        <td className="py-3 px-4 text-sm text-gray-500 dark:text-gray-300">
                                            {formatDate(client.dateOfBirth)}
                                        </td>
                                        <td className="py-3 px-4 text-sm text-gray-500 dark:text-gray-300">
                                            {client.gender}
                                        </td>
                                        <td className="py-3 px-4 text-sm text-gray-500 dark:text-gray-300">
                                            {client.address}
                                        </td>
                                        <td className="py-3 px-4 text-sm text-gray-500 dark:text-gray-300">
                                            {client.phone}
                                        </td>
                                        <td className="py-3 px-4 text-sm text-gray-500 dark:text-gray-300">
                                            {client.email}
                                        </td>
                                        <td className="py-3 px-4 text-sm text-gray-500 dark:text-gray-300">
                                            {client.idNumber}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
}