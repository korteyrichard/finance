import React, { useState, useEffect } from 'react';
import { Link } from '@inertiajs/react';
import { useSelector } from 'react-redux';

export default function AdminPaymentsPage() {
    const user = useSelector((state) => state.auth.user);
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [payments, setPayments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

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

    useEffect(() => {
        // Mock data for admin view - in real app this would come from server
        setTimeout(() => {
            setPayments([
                {
                    id: 1,
                    Client: { firstName: 'Alice', lastName: 'Johnson' },
                    createdAt: '2024-02-15T10:30:00Z',
                    amount: 500,
                    User: { userName: 'john_doe' },
                    Loan: { loanId: 1001 }
                },
                {
                    id: 2,
                    Client: { firstName: 'Bob', lastName: 'Wilson' },
                    createdAt: '2024-02-20T14:20:00Z',
                    amount: 750,
                    User: { userName: 'jane_smith' },
                    Loan: { loanId: 1002 }
                },
                {
                    id: 3,
                    Client: { firstName: 'Carol', lastName: 'Davis' },
                    createdAt: '2024-03-01T09:15:00Z',
                    amount: 300,
                    User: { userName: 'john_doe' },
                    Loan: { loanId: 1003 }
                },
                {
                    id: 4,
                    Client: { firstName: 'David', lastName: 'Brown' },
                    createdAt: '2024-03-05T16:45:00Z',
                    amount: 1000,
                    User: { userName: 'jane_smith' },
                    Loan: { loanId: 1004 }
                },
                {
                    id: 5,
                    Client: { firstName: 'Eva', lastName: 'Martinez' },
                    createdAt: '2024-03-10T11:30:00Z',
                    amount: 600,
                    User: { userName: 'admin_user' },
                    Loan: { loanId: 1005 }
                },
                {
                    id: 6,
                    Client: { firstName: 'Frank', lastName: 'Taylor' },
                    createdAt: '2024-03-15T13:20:00Z',
                    amount: 450,
                    User: { userName: 'john_doe' },
                    Loan: { loanId: 1006 }
                },
                {
                    id: 7,
                    Client: { firstName: 'Grace', lastName: 'Anderson' },
                    createdAt: '2024-03-20T08:10:00Z',
                    amount: 800,
                    User: { userName: 'jane_smith' },
                    Loan: { loanId: 1007 }
                },
                {
                    id: 8,
                    Client: { firstName: 'Henry', lastName: 'White' },
                    createdAt: '2024-03-25T15:40:00Z',
                    amount: 350,
                    User: { userName: 'admin_user' },
                    Loan: { loanId: 1008 }
                },
                {
                    id: 9,
                    Client: { firstName: 'Ivy', lastName: 'Clark' },
                    createdAt: '2024-04-01T12:25:00Z',
                    amount: 900,
                    User: { userName: 'john_doe' },
                    Loan: { loanId: 1009 }
                },
                {
                    id: 10,
                    Client: { firstName: 'Jack', lastName: 'Lewis' },
                    createdAt: '2024-04-05T10:15:00Z',
                    amount: 550,
                    User: { userName: 'jane_smith' },
                    Loan: { loanId: 1010 }
                },
                {
                    id: 11,
                    Client: { firstName: 'Kate', lastName: 'Walker' },
                    createdAt: '2024-04-10T14:50:00Z',
                    amount: 700,
                    User: { userName: 'admin_user' },
                    Loan: { loanId: 1011 }
                },
                {
                    id: 12,
                    Client: { firstName: 'Liam', lastName: 'Hall' },
                    createdAt: '2024-04-15T09:30:00Z',
                    amount: 425,
                    User: { userName: 'john_doe' },
                    Loan: { loanId: 1012 }
                },
                {
                    id: 13,
                    Client: { firstName: 'Mia', lastName: 'Young' },
                    createdAt: '2024-04-20T16:20:00Z',
                    amount: 650,
                    User: { userName: 'jane_smith' },
                    Loan: { loanId: 1013 }
                },
                {
                    id: 14,
                    Client: { firstName: 'Noah', lastName: 'King' },
                    createdAt: '2024-04-25T11:45:00Z',
                    amount: 775,
                    User: { userName: 'admin_user' },
                    Loan: { loanId: 1014 }
                },
                {
                    id: 15,
                    Client: { firstName: 'Olivia', lastName: 'Scott' },
                    createdAt: '2024-05-01T13:10:00Z',
                    amount: 525,
                    User: { userName: 'john_doe' },
                    Loan: { loanId: 1015 }
                }
            ]);
            setLoading(false);
        }, 1000);
    }, []);

    const handleChangePage = (newPage) => {
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (value) => {
        setRowsPerPage(parseInt(value, 10));
        setPage(0);
    };

    const paginatedPayments = payments.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);
    const totalPages = Math.ceil(payments.length / rowsPerPage);

    if (loading) {
        return (
            <div className="p-6 flex justify-center items-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-600"></div>
                <span className="ml-2 text-gray-600 dark:text-gray-300">Loading all payments...</span>
            </div>
        );
    }

    if (error) {
        return (
            <div className="p-6">
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
                    Error: {error}
                </div>
            </div>
        );
    }

    return (
        <div className="p-6">
            <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">All Payments</h1>
            
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="min-w-full">
                        <thead className="bg-gray-50 dark:bg-gray-700">
                            <tr>
                                <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Client Name</th>
                                <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Payment Date</th>
                                <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Amount</th>
                                <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Created By</th>
                                <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Loan Account</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200 dark:divide-gray-600">
                            {paginatedPayments.map((payment) => (
                                <tr key={payment.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                                    <td className="py-4 px-6 text-sm font-medium text-gray-900 dark:text-white">
                                        <Link 
                                            href={`/dashboard/admin/payments/${payment.id}`}
                                            className="text-orange-600 hover:text-orange-800 dark:text-orange-400 dark:hover:text-orange-300"
                                        >
                                            {payment.Client.firstName} {payment.Client.lastName}
                                        </Link>
                                    </td>
                                    <td className="py-4 px-6 text-sm text-gray-500 dark:text-gray-300">
                                        {formatDate(payment.createdAt)}
                                    </td>
                                    <td className="py-4 px-6 text-sm text-gray-500 dark:text-gray-300">
                                        GHC {payment.amount.toLocaleString()}
                                    </td>
                                    <td className="py-4 px-6 text-sm text-gray-500 dark:text-gray-300">
                                        {payment.User.userName}
                                    </td>
                                    <td className="py-4 px-6 text-sm text-gray-500 dark:text-gray-300">
                                        {payment.Loan.loanId}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                
                {/* Pagination */}
                <div className="bg-white dark:bg-gray-800 px-4 py-3 flex items-center justify-between border-t border-gray-200 dark:border-gray-600">
                    <div className="flex items-center">
                        <span className="text-sm text-gray-700 dark:text-gray-300 mr-2">Rows per page:</span>
                        <select 
                            value={rowsPerPage} 
                            onChange={(e) => handleChangeRowsPerPage(e.target.value)}
                            className="border border-gray-300 rounded px-2 py-1 text-sm dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                        >
                            <option value={5}>5</option>
                            <option value={10}>10</option>
                            <option value={25}>25</option>
                        </select>
                    </div>
                    <div className="flex items-center space-x-2">
                        <span className="text-sm text-gray-700 dark:text-gray-300">
                            {page * rowsPerPage + 1}-{Math.min((page + 1) * rowsPerPage, payments.length)} of {payments.length}
                        </span>
                        <button 
                            onClick={() => handleChangePage(page - 1)}
                            disabled={page === 0}
                            className="px-2 py-1 text-sm border border-gray-300 rounded disabled:opacity-50 dark:border-gray-600 dark:text-white"
                        >
                            Previous
                        </button>
                        <button 
                            onClick={() => handleChangePage(page + 1)}
                            disabled={page >= totalPages - 1}
                            className="px-2 py-1 text-sm border border-gray-300 rounded disabled:opacity-50 dark:border-gray-600 dark:text-white"
                        >
                            Next
                        </button>
                    </div>
                </div>
            </div>
            
            {payments.length === 0 && !loading && (
                <div className="text-center py-8">
                    <p className="text-gray-500 dark:text-gray-400">No payments found.</p>
                </div>
            )}
        </div>
    );
}