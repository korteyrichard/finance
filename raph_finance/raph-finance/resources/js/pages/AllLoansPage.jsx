import React, { useState, useEffect } from 'react';
import { Link } from '@inertiajs/react';
import { useSelector } from 'react-redux';

export default function AllLoansPage() {
    const user = useSelector((state) => state.auth.user);
    const [loans, setLoans] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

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

    useEffect(() => {
        // Mock data for admin view - in real app this would come from server
        setTimeout(() => {
            setLoans([
                {
                    loanId: 1,
                    Client: { firstName: 'Alice', lastName: 'Johnson' },
                    loanAmount: 5000,
                    paymentAmount: 5600,
                    interestRate: 12,
                    repaymentTerm: 24,
                    monthsLeft: 18,
                    startDate: '2024-01-15',
                    endDate: '2026-01-15',
                    amountLeft: 2800
                },
                {
                    loanId: 2,
                    Client: { firstName: 'Bob', lastName: 'Wilson' },
                    loanAmount: 3000,
                    paymentAmount: 3300,
                    interestRate: 10,
                    repaymentTerm: 12,
                    monthsLeft: 8,
                    startDate: '2024-02-01',
                    endDate: '2025-02-01',
                    amountLeft: 1650
                },
                {
                    loanId: 3,
                    Client: { firstName: 'Carol', lastName: 'Davis' },
                    loanAmount: 7500,
                    paymentAmount: 8400,
                    interestRate: 12,
                    repaymentTerm: 36,
                    monthsLeft: 30,
                    startDate: '2024-03-10',
                    endDate: '2027-03-10',
                    amountLeft: 4200
                },
                {
                    loanId: 4,
                    Client: { firstName: 'David', lastName: 'Brown' },
                    loanAmount: 2500,
                    paymentAmount: 2750,
                    interestRate: 10,
                    repaymentTerm: 18,
                    monthsLeft: 12,
                    startDate: '2024-01-20',
                    endDate: '2025-07-20',
                    amountLeft: 1375
                },
                {
                    loanId: 5,
                    Client: { firstName: 'Eva', lastName: 'Martinez' },
                    loanAmount: 10000,
                    paymentAmount: 11200,
                    interestRate: 12,
                    repaymentTerm: 48,
                    monthsLeft: 42,
                    startDate: '2024-04-01',
                    endDate: '2028-04-01',
                    amountLeft: 9800
                }
            ]);
            setLoading(false);
        }, 1000);
    }, []);

    if (loading) {
        return (
            <div className="p-6 flex justify-center items-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
                <span className="ml-2 text-gray-600 dark:text-gray-300">Loading all loans...</span>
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
            <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">All Loans</h1>
            
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">Loans Overview</h2>
                
                <div className="overflow-x-auto">
                    <table className="min-w-full">
                        <thead className="bg-gray-50 dark:bg-gray-700">
                            <tr>
                                <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Client</th>
                                <th className="py-3 px-4 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Loan Amount (GHC)</th>
                                <th className="py-3 px-4 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Payment Amount (GHC)</th>
                                <th className="py-3 px-4 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Interest Rate (%)</th>
                                <th className="py-3 px-4 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Duration (months)</th>
                                <th className="py-3 px-4 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Months Left</th>
                                <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Start Date</th>
                                <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">End Date</th>
                                <th className="py-3 px-4 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Amount Left (GHC)</th>
                                <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200 dark:divide-gray-600">
                            {loans.map((loan) => (
                                <tr key={loan.loanId} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                                    <td className="py-3 px-4 text-sm font-medium text-gray-900 dark:text-white">
                                        {loan.Client.firstName} {loan.Client.lastName}
                                    </td>
                                    <td className="py-3 px-4 text-sm text-gray-500 dark:text-gray-300 text-right">
                                        {loan.loanAmount.toFixed(2)}
                                    </td>
                                    <td className="py-3 px-4 text-sm text-gray-500 dark:text-gray-300 text-right">
                                        {loan.paymentAmount.toFixed(2)}
                                    </td>
                                    <td className="py-3 px-4 text-sm text-gray-500 dark:text-gray-300 text-right">
                                        {loan.interestRate}
                                    </td>
                                    <td className="py-3 px-4 text-sm text-gray-500 dark:text-gray-300 text-right">
                                        {loan.repaymentTerm}
                                    </td>
                                    <td className="py-3 px-4 text-sm text-gray-500 dark:text-gray-300 text-right">
                                        {loan.monthsLeft !== undefined ? loan.monthsLeft : 'N/A'}
                                    </td>
                                    <td className="py-3 px-4 text-sm text-gray-500 dark:text-gray-300">
                                        {formatDate(loan.startDate)}
                                    </td>
                                    <td className="py-3 px-4 text-sm text-gray-500 dark:text-gray-300">
                                        {formatDate(loan.endDate)}
                                    </td>
                                    <td className="py-3 px-4 text-sm text-gray-500 dark:text-gray-300 text-right">
                                        {loan.amountLeft.toFixed(2)}
                                    </td>
                                    <td className="py-3 px-4 text-sm font-medium">
                                        <Link 
                                            href={`/dashboard/admin/loans/${loan.loanId}`}
                                            className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-xs transition-colors"
                                        >
                                            Details
                                        </Link>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                
                {loans.length === 0 && !loading && (
                    <div className="text-center py-8">
                        <p className="text-gray-500 dark:text-gray-400">No loans found.</p>
                    </div>
                )}
            </div>
        </div>
    );
}