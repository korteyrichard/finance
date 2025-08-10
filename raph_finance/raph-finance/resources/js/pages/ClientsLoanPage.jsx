import React, { useState, useEffect } from 'react';
import { usePage } from '@inertiajs/react';
import { useSelector } from 'react-redux';

export default function ClientsLoanPage() {
    const { clientId } = usePage().props;
    const user = useSelector((state) => state.auth.user);
    const [loans, setLoans] = useState([]);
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
        // Mock data for client loans - in real app this would come from server
        setTimeout(() => {
            setLoans([
                {
                    _id: '1',
                    loanId: 1001,
                    loanAmount: 5000,
                    interestRate: 12,
                    repaymentTerm: 24,
                    status: 'Active',
                    Client: { firstName: 'Alice', lastName: 'Johnson' },
                    createdAt: '2024-01-15T10:30:00Z'
                },
                {
                    _id: '2',
                    loanId: 1002,
                    loanAmount: 3000,
                    interestRate: 10,
                    repaymentTerm: 18,
                    status: 'Active',
                    Client: { firstName: 'Alice', lastName: 'Johnson' },
                    createdAt: '2024-03-10T14:20:00Z'
                },
                {
                    _id: '3',
                    loanId: 1003,
                    loanAmount: 7500,
                    interestRate: 12,
                    repaymentTerm: 36,
                    status: 'Completed',
                    Client: { firstName: 'Alice', lastName: 'Johnson' },
                    createdAt: '2023-08-22T09:15:00Z'
                }
            ]);
            setLoading(false);
        }, 1000);
    }, [clientId]);

    if (loading) {
        return (
            <div className="p-6 flex justify-center items-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                <span className="ml-2 text-gray-600 dark:text-gray-300">Loading client loans...</span>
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

    if (!loans || loans.length === 0) {
        return (
            <div className="p-6">
                <div className="bg-blue-100 border border-blue-400 text-blue-700 px-4 py-3 rounded">
                    No loans found for this client.
                </div>
            </div>
        );
    }

    return (
        <div className="p-6">
            <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">Client Loans</h1>
            
            <div className="flex flex-wrap gap-4 justify-start">
                {loans.map((loan, index) => (
                    <div 
                        key={loan._id}
                        className="bg-white dark:bg-gray-800 rounded-xl shadow-lg min-w-[350px] max-w-[400px] flex-1 mb-4"
                    >
                        <div className="p-4 border-b border-gray-200 dark:border-gray-600">
                            <h2 className="text-lg font-bold text-gray-800 dark:text-white">
                                Loan #{index + 1}
                            </h2>
                        </div>
                        
                        <div className="p-4">
                            <table className="w-full">
                                <tbody className="divide-y divide-gray-200 dark:divide-gray-600">
                                    <tr>
                                        <td className="py-2 pr-4 font-medium text-gray-600 dark:text-gray-300">ID</td>
                                        <td className="py-2 text-gray-800 dark:text-white">{loan.loanId}</td>
                                    </tr>
                                    <tr>
                                        <td className="py-2 pr-4 font-medium text-gray-600 dark:text-gray-300">Amount</td>
                                        <td className="py-2 text-gray-800 dark:text-white">
                                            GHC {loan.loanAmount?.toLocaleString()}
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="py-2 pr-4 font-medium text-gray-600 dark:text-gray-300">Interest Rate</td>
                                        <td className="py-2 text-gray-800 dark:text-white">{loan.interestRate}%</td>
                                    </tr>
                                    <tr>
                                        <td className="py-2 pr-4 font-medium text-gray-600 dark:text-gray-300">Term</td>
                                        <td className="py-2 text-gray-800 dark:text-white">{loan.repaymentTerm} months</td>
                                    </tr>
                                    <tr>
                                        <td className="py-2 pr-4 font-medium text-gray-600 dark:text-gray-300">Status</td>
                                        <td className="py-2">
                                            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                                loan.status === 'Active' 
                                                    ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' 
                                                    : loan.status === 'Completed'
                                                    ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
                                                    : 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
                                            }`}>
                                                {loan.status}
                                            </span>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="py-2 pr-4 font-medium text-gray-600 dark:text-gray-300">Created By</td>
                                        <td className="py-2 text-gray-800 dark:text-white">
                                            {loan.Client.firstName} {loan.Client.lastName}
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="py-2 pr-4 font-medium text-gray-600 dark:text-gray-300">Created Date</td>
                                        <td className="py-2 text-gray-800 dark:text-white">
                                            {formatDate(loan.createdAt)}
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}