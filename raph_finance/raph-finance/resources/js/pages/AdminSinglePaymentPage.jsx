import React, { useState, useEffect } from 'react';
import { usePage, router } from '@inertiajs/react';
import { useSelector } from 'react-redux';

export default function AdminSinglePaymentPage() {
    const { paymentId } = usePage().props;
    const user = useSelector((state) => state.auth.user);
    const [payment, setPayment] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [editAmount, setEditAmount] = useState('');
    const [updateSuccess, setUpdateSuccess] = useState(false);
    const [updateError, setUpdateError] = useState('');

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
        // Mock data - in real app this would come from server
        setTimeout(() => {
            const mockPayment = {
                id: paymentId || 1,
                Client: { firstName: 'Alice', lastName: 'Johnson' },
                createdAt: '2024-02-15T10:30:00Z',
                amount: 500,
                User: { userName: 'john_doe' },
                Loan: { loanId: 1001 }
            };
            setPayment(mockPayment);
            setEditAmount(mockPayment.amount);
            setLoading(false);
        }, 1000);
    }, [paymentId]);

    const handleUpdatePayment = (e) => {
        e.preventDefault();
        
        if (!editAmount || parseFloat(editAmount) <= 0) {
            setUpdateError('Please enter a valid amount.');
            return;
        }

        router.put(`/admin/payments/${paymentId}`, {
            amount: parseFloat(editAmount)
        }, {
            onSuccess: () => {
                setPayment(prev => ({ ...prev, amount: parseFloat(editAmount) }));
                setUpdateSuccess(true);
                setUpdateError('');
                setTimeout(() => setUpdateSuccess(false), 4000);
            },
            onError: () => {
                setUpdateError('Failed to update payment. Please try again.');
                setTimeout(() => setUpdateError(''), 3000);
            }
        });
    };

    if (loading) {
        return (
            <div className="p-6 flex justify-center items-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-600"></div>
                <span className="ml-2 text-gray-600 dark:text-gray-300">Loading payment details...</span>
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
        <div className="p-6 max-w-2xl mx-auto space-y-6">
            <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Payment Details</h1>
            
            {updateSuccess && (
                <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">
                    Payment updated successfully!
                </div>
            )}

            {/* Update Payment Form */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                <h2 className="text-lg font-bold text-gray-800 dark:text-white mb-4">Update Payment Amount</h2>
                
                <form onSubmit={handleUpdatePayment} className="space-y-4">
                    <div className="flex gap-4 items-end">
                        <div className="flex-1">
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                New Amount (GHC)
                            </label>
                            <input
                                type="number"
                                step="0.01"
                                value={editAmount}
                                onChange={(e) => setEditAmount(e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                required
                            />
                        </div>
                        <button
                            type="submit"
                            className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-2 rounded-md transition-colors"
                        >
                            Update Payment
                        </button>
                    </div>
                    {updateError && (
                        <p className="text-red-500 text-sm mt-1">{updateError}</p>
                    )}
                </form>
            </div>
            
            {/* Payment Details Table */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
                <table className="w-full">
                    <tbody className="divide-y divide-gray-200 dark:divide-gray-600">
                        <tr>
                            <td className="py-4 px-6 font-medium text-gray-600 dark:text-gray-300 w-1/2 text-left">
                                Payment ID
                            </td>
                            <td className="py-4 px-6 text-gray-800 dark:text-white w-1/2 text-right">
                                {payment?.id}
                            </td>
                        </tr>
                        <tr>
                            <td className="py-4 px-6 font-medium text-gray-600 dark:text-gray-300 w-1/2 text-left">
                                Client Name
                            </td>
                            <td className="py-4 px-6 text-gray-800 dark:text-white w-1/2 text-right">
                                {payment?.Client?.lastName} {payment?.Client?.firstName}
                            </td>
                        </tr>
                        <tr>
                            <td className="py-4 px-6 font-medium text-gray-600 dark:text-gray-300 w-1/2 text-left">
                                Payment Date
                            </td>
                            <td className="py-4 px-6 text-gray-800 dark:text-white w-1/2 text-right">
                                {formatDate(payment?.createdAt)}
                            </td>
                        </tr>
                        <tr>
                            <td className="py-4 px-6 font-medium text-gray-600 dark:text-gray-300 w-1/2 text-left">
                                Amount
                            </td>
                            <td className="py-4 px-6 text-gray-800 dark:text-white w-1/2 text-right">
                                GHC {payment?.amount?.toLocaleString()}
                            </td>
                        </tr>
                        <tr>
                            <td className="py-4 px-6 font-medium text-gray-600 dark:text-gray-300 w-1/2 text-left">
                                Created By
                            </td>
                            <td className="py-4 px-6 text-gray-800 dark:text-white w-1/2 text-right">
                                {payment?.User?.userName}
                            </td>
                        </tr>
                        <tr>
                            <td className="py-4 px-6 font-medium text-gray-600 dark:text-gray-300 w-1/2 text-left">
                                Loan Account
                            </td>
                            <td className="py-4 px-6 text-gray-800 dark:text-white w-1/2 text-right">
                                {payment?.Loan?.loanId}
                            </td>
                        </tr>
                        <tr>
                            <td className="py-4 px-6 font-medium text-gray-600 dark:text-gray-300 w-1/2 text-left">
                                Transaction ID
                            </td>
                            <td className="py-4 px-6 text-gray-800 dark:text-white w-1/2 text-right">
                                {payment?.id}
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
}