import React, { useState, useEffect } from 'react';
import { Link } from '@inertiajs/react';
import { useSelector } from 'react-redux';

export default function AllClients() {
    const user = useSelector((state) => state.auth.user);
    const [clients, setClients] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Mock data for admin view - in real app this would come from server
        setTimeout(() => {
            setClients([
                {
                    clientId: 1,
                    firstName: 'Alice',
                    lastName: 'Johnson',
                    dateOfBirth: '1990-05-15',
                    gender: 'Female',
                    address: '123 Main St, City',
                    phone: '123-456-7890',
                    email: 'alice@example.com'
                },
                {
                    clientId: 2,
                    firstName: 'Bob',
                    lastName: 'Wilson',
                    dateOfBirth: '1985-08-22',
                    gender: 'Male',
                    address: '456 Oak Ave, Town',
                    phone: '098-765-4321',
                    email: 'bob@example.com'
                },
                {
                    clientId: 3,
                    firstName: 'Carol',
                    lastName: 'Davis',
                    dateOfBirth: '1992-12-10',
                    gender: 'Female',
                    address: '789 Pine Rd, Village',
                    phone: '555-123-4567',
                    email: 'carol@example.com'
                },
                {
                    clientId: 4,
                    firstName: 'David',
                    lastName: 'Brown',
                    dateOfBirth: '1988-03-25',
                    gender: 'Male',
                    address: '321 Elm St, City',
                    phone: '444-987-6543',
                    email: 'david@example.com'
                }
            ]);
            setLoading(false);
        }, 1000);
    }, []);

    const formatDate = (dateString) => {
        if (!dateString) return '';
        try {
            const date = new Date(dateString);
            if (isNaN(date.getTime())) return dateString;
            return date.toLocaleDateString();
        } catch (e) {
            return dateString;
        }
    };

    if (loading) {
        return (
            <div className="p-6 flex justify-center items-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                <span className="ml-2 text-gray-600 dark:text-gray-300">Loading all clients...</span>
            </div>
        );
    }

    return (
        <div className="p-6">
            <div className="text-center mb-6">
                <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
                    All Clients
                </h1>
            </div>
            
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="min-w-full">
                        <thead className="bg-gray-50 dark:bg-gray-700">
                            <tr>
                                <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                                    First Name
                                </th>
                                <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                                    Last Name
                                </th>
                                <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                                    Date of Birth
                                </th>
                                <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                                    Gender
                                </th>
                                <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                                    Address
                                </th>
                                <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                                    Phone
                                </th>
                                <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                                    Email
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200 dark:divide-gray-600">
                            {clients.map((client, index) => (
                                <tr key={index} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                                    <td className="py-4 px-6 text-sm font-medium text-gray-900 dark:text-white">
                                        <Link 
                                            href={`/dashboard/clients/${client.clientId}`}
                                            className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
                                        >
                                            {client.firstName}
                                        </Link>
                                    </td>
                                    <td className="py-4 px-6 text-sm text-gray-500 dark:text-gray-300">
                                        {client.lastName}
                                    </td>
                                    <td className="py-4 px-6 text-sm text-gray-500 dark:text-gray-300">
                                        {formatDate(client.dateOfBirth)}
                                    </td>
                                    <td className="py-4 px-6 text-sm text-gray-500 dark:text-gray-300">
                                        {client.gender}
                                    </td>
                                    <td className="py-4 px-6 text-sm text-gray-500 dark:text-gray-300">
                                        {client.address}
                                    </td>
                                    <td className="py-4 px-6 text-sm text-gray-500 dark:text-gray-300">
                                        {client.phone}
                                    </td>
                                    <td className="py-4 px-6 text-sm text-gray-500 dark:text-gray-300">
                                        {client.email}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
            
            {clients.length === 0 && !loading && (
                <div className="text-center py-8">
                    <p className="text-gray-500 dark:text-gray-400">No clients found.</p>
                </div>
            )}
        </div>
    );
}