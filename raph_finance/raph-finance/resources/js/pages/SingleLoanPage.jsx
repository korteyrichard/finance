import React, { useState, useEffect } from 'react';
import { usePage, router } from '@inertiajs/react';
import { useSelector } from 'react-redux';

export default function SingleLoanPage() {
    const { loanId } = usePage().props;
    const user = useSelector((state) => state.auth.user);
    
    // Mock loan data - in real app this would come from server
    const [loan, setLoan] = useState({
        loanId: loanId || 1,
        clientId: 1,
        clientName: 'Alice Johnson',
        loanAmount: 5000,
        paymentAmount: 5600,
        interestRate: 12,
        repaymentTerm: 24,
        monthsLeft: 18,
        startDate: '2024-01-15',
        endDate: '2026-01-15',
        amountLeft: 2800,
        createdBy: 'john_doe'
    });
    
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [openDialog, setOpenDialog] = useState(false);
    const [paymentAmount, setPaymentAmount] = useState('');
    const [paymentError, setPaymentError] = useState('');
    const [payments, setPayments] = useState([
        { id: 1, amount: 500, createdAt: '2024-02-15', processedBy: 'john_doe' },
        { id: 2, amount: 500, createdAt: '2024-03-15', processedBy: 'john_doe' },
        { id: 3, amount: 500, createdAt: '2024-04-15', processedBy: 'jane_smith' }
    ]);

    // Generate PDF for loan agreement
    const generateLoanPDF = () => {
        const printWindow = window.open('', '_blank');
        const currentDate = new Date().toLocaleDateString();
        
        printWindow.document.write(`
            <html>
                <head>
                    <title>Loan Agreement - ${loan.loanId}</title>
                    <style>
                        body { font-family: Arial, sans-serif; padding: 20px; }
                        .header { text-align: center; font-size: 20px; font-weight: bold; margin-bottom: 30px; }
                        .section { margin-bottom: 20px; }
                        .section-title { font-size: 14px; font-weight: bold; margin-bottom: 10px; }
                        .detail { margin-bottom: 5px; }
                        .signature { margin-top: 50px; }
                    </style>
                </head>
                <body>
                    <div class="header">LOAN AGREEMENT</div>
                    
                    <div class="section">
                        <div class="section-title">CLIENT INFORMATION</div>
                        <div class="detail">Name: ${loan.clientName}</div>
                        <div class="detail">Date: ${currentDate}</div>
                    </div>
                    
                    <div class="section">
                        <div class="section-title">LOAN DETAILS</div>
                        <div class="detail">Loan ID: ${loan.loanId}</div>
                        <div class="detail">Principal Amount: GHC ${loan.loanAmount.toFixed(2)}</div>
                        <div class="detail">Interest Rate: ${loan.interestRate}%</div>
                        <div class="detail">Total Payment Amount: GHC ${loan.paymentAmount.toFixed(2)}</div>
                        <div class="detail">Duration: ${loan.repaymentTerm} months</div>
                        <div class="detail">Amount Left: GHC ${loan.amountLeft.toFixed(2)}</div>
                    </div>
                    
                    <div class="section">
                        <div class="section-title">TERMS AND CONDITIONS</div>
                        <div class="detail">1. The borrower agrees to repay the loan amount plus interest as specified above.</div>
                        <div class="detail">2. Monthly payments are due on the same date each month.</div>
                        <div class="detail">3. Late payments may incur additional fees.</div>
                    </div>
                    
                    <div class="signature">
                        <div>Borrower Signature: _________________________ Date: _________</div>
                        <br>
                        <div>Lender Signature: __________________________ Date: _________</div>
                    </div>
                </body>
            </html>
        `);
        
        printWindow.document.close();
        printWindow.print();
    };

    const handleDeleteConfirm = () => {
        router.delete(`/loans/${loanId}`, {
            onSuccess: () => {
                setSuccess('Loan deleted successfully!');
                setTimeout(() => {
                    router.visit('/dashboard/loans');
                }, 1500);
            },
            onError: () => {
                setError('Failed to delete loan. Please try again.');
                setTimeout(() => setError(''), 3000);
            }
        });
        setOpenDialog(false);
    };

    const handlePaymentSubmit = (e) => {
        e.preventDefault();
        
        if (!paymentAmount) {
            setPaymentError('Payment amount is required.');
            return;
        }

        const amount = parseFloat(paymentAmount);
        if (amount <= 0 || amount > loan.amountLeft) {
            setPaymentError('Invalid payment amount.');
            return;
        }

        router.post(`/payments`, {
            loanId: loan.loanId,
            clientId: loan.clientId,
            amount: amount
        }, {
            onSuccess: () => {
                setSuccess('Payment created successfully!');
                setPaymentAmount('');
                setPaymentError('');
                // Update loan amount left
                setLoan(prev => ({
                    ...prev,
                    amountLeft: prev.amountLeft - amount
                }));
                // Add new payment to list
                setPayments(prev => [{
                    id: Date.now(),
                    amount: amount,
                    createdAt: new Date().toISOString(),
                    processedBy: user?.userName || 'current_user'
                }, ...prev]);
                setTimeout(() => setSuccess(''), 3000);
            },
            onError: () => {
                setPaymentError('Failed to create payment. Please try again.');
                setTimeout(() => setPaymentError(''), 3000);
            }
        });
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString();
    };

    if (loading) {
        return (
            <div className="p-6 flex justify-center items-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                <span className="ml-2 text-gray-600 dark:text-gray-300">Loading loan details...</span>
            </div>
        );
    }

    if (error && !success) {
        return (
            <div className="p-6">
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
                    {error}
                </div>
            </div>
        );
    }

    return (
        <div className="p-6 space-y-6">
            {success && (
                <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">
                    {success}
                </div>
            )}

            {/* Loan Details */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">Loan Details</h2>
                
                <div className="overflow-x-auto">
                    <table className="min-w-full">
                        <tbody className="divide-y divide-gray-200 dark:divide-gray-600">
                            <tr>
                                <td className="py-3 px-4 font-medium text-gray-600 dark:text-gray-300">Loan Amount</td>
                                <td className="py-3 px-4 text-gray-800 dark:text-white">GHC {loan.loanAmount.toFixed(2)}</td>
                            </tr>
                            <tr>
                                <td className="py-3 px-4 font-medium text-gray-600 dark:text-gray-300">Payment Amount (Total with Interest)</td>
                                <td className="py-3 px-4 text-gray-800 dark:text-white">GHC {loan.paymentAmount.toFixed(2)}</td>
                            </tr>
                            <tr>
                                <td className="py-3 px-4 font-medium text-gray-600 dark:text-gray-300">Interest Rate</td>
                                <td className="py-3 px-4 text-gray-800 dark:text-white">{loan.interestRate}%</td>
                            </tr>
                            <tr>
                                <td className="py-3 px-4 font-medium text-gray-600 dark:text-gray-300">Duration</td>
                                <td className="py-3 px-4 text-gray-800 dark:text-white">{loan.repaymentTerm} months</td>
                            </tr>
                            <tr>
                                <td className="py-3 px-4 font-medium text-gray-600 dark:text-gray-300">Months Left</td>
                                <td className="py-3 px-4 text-gray-800 dark:text-white">{loan.monthsLeft} months</td>
                            </tr>
                            <tr>
                                <td className="py-3 px-4 font-medium text-gray-600 dark:text-gray-300">Start Date</td>
                                <td className="py-3 px-4 text-gray-800 dark:text-white">{loan.startDate}</td>
                            </tr>
                            <tr>
                                <td className="py-3 px-4 font-medium text-gray-600 dark:text-gray-300">End Date</td>
                                <td className="py-3 px-4 text-gray-800 dark:text-white">{loan.endDate}</td>
                            </tr>
                            <tr>
                                <td className="py-3 px-4 font-medium text-gray-600 dark:text-gray-300">Amount Left</td>
                                <td className="py-3 px-4 text-gray-800 dark:text-white">GHC {loan.amountLeft.toFixed(2)}</td>
                            </tr>
                            <tr>
                                <td className="py-3 px-4 font-medium text-gray-600 dark:text-gray-300">Created By</td>
                                <td className="py-3 px-4 text-gray-800 dark:text-white">{loan.createdBy}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                
                <div className="mt-6 flex space-x-4">
                    <button
                        onClick={generateLoanPDF}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
                    >
                        Generate PDF
                    </button>
                    <button
                        onClick={() => setOpenDialog(true)}
                        className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors"
                    >
                        Delete Loan
                    </button>
                </div>
            </div>

            {/* Payment Form */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">Make a Payment</h2>
                
                <form onSubmit={handlePaymentSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                Payment Amount (GHC)
                            </label>
                            <input
                                type="number"
                                step="0.01"
                                value={paymentAmount}
                                onChange={(e) => setPaymentAmount(e.target.value)}
                                max={loan.amountLeft}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                required
                            />
                            {paymentError && <p className="text-red-500 text-sm mt-1">{paymentError}</p>}
                        </div>
                    </div>
                    <button
                        type="submit"
                        className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg transition-colors"
                    >
                        Submit Payment
                    </button>
                </form>
            </div>

            {/* Payment History */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">Payment History</h2>
                
                <div className="overflow-x-auto">
                    <table className="min-w-full">
                        <thead className="bg-gray-50 dark:bg-gray-700">
                            <tr>
                                <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Payment Date</th>
                                <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Amount</th>
                                <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Payment ID</th>
                                <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Processed By</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200 dark:divide-gray-600">
                            {payments.length > 0 ? (
                                payments.map((payment) => (
                                    <tr key={payment.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                                        <td className="py-3 px-4 text-sm text-gray-900 dark:text-white">
                                            {formatDate(payment.createdAt)}
                                        </td>
                                        <td className="py-3 px-4 text-sm text-gray-500 dark:text-gray-300">
                                            GHC {payment.amount.toFixed(2)}
                                        </td>
                                        <td className="py-3 px-4 text-sm text-gray-500 dark:text-gray-300">
                                            {payment.id}
                                        </td>
                                        <td className="py-3 px-4 text-sm text-gray-500 dark:text-gray-300">
                                            {payment.processedBy}
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={4} className="py-8 text-center text-gray-500 dark:text-gray-400">
                                        No payments recorded yet
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Delete Confirmation Dialog */}
            {openDialog && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 w-full max-w-md">
                        <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-4">
                            Confirm Loan Deletion
                        </h3>
                        <p className="text-gray-600 dark:text-gray-300 mb-6">
                            Are you sure you want to delete this loan? This action cannot be undone.
                        </p>
                        <div className="flex justify-end space-x-4">
                            <button
                                onClick={() => setOpenDialog(false)}
                                className="px-4 py-2 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleDeleteConfirm}
                                className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}