import React, { useState, useEffect } from 'react';
import { Link } from '@inertiajs/react';
import { useSelector } from 'react-redux';

export default function Loans() {
    const user = useSelector((state) => state.auth.user);
    const [loans, setLoans] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Generate PDF for loan agreement
    const generateLoanPDF = (loan) => {
        // Simple PDF generation using window.print() for now
        // In a real app, you'd use a library like jsPDF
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

    useEffect(() => {
        // Mock data - in real app this would come from server
        setTimeout(() => {
            setLoans([
                {
                    loanId: 1,
                    clientName: 'Alice Johnson',
                    loanAmount: 5000,
                    paymentAmount: 5600,
                    interestRate: 12,
                    repaymentTerm: 24,
                    amountLeft: 2800
                },
                {
                    loanId: 2,
                    clientName: 'Bob Wilson',
                    loanAmount: 3000,
                    paymentAmount: 3300,
                    interestRate: 10,
                    repaymentTerm: 12,
                    amountLeft: 1650
                },
                {
                    loanId: 3,
                    clientName: 'Carol Davis',
                    loanAmount: 7500,
                    paymentAmount: 8400,
                    interestRate: 12,
                    repaymentTerm: 36,
                    amountLeft: 4200
                }
            ]);
            setLoading(false);
        }, 1000);
    }, []);

    if (loading) {
        return (
            <div className="p-6 flex justify-center items-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
                <span className="ml-2 text-gray-600 dark:text-gray-300">Loading loans...</span>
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
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">Loans Overview</h1>
                
                <div className="overflow-x-auto">
                    <table className="min-w-full">
                        <thead className="bg-gray-50 dark:bg-gray-700">
                            <tr>
                                <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Name</th>
                                <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Loan ID</th>
                                <th className="py-3 px-4 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Loan Amount (GHC)</th>
                                <th className="py-3 px-4 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Payment Amount (GHC)</th>
                                <th className="py-3 px-4 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Interest Rate (%)</th>
                                <th className="py-3 px-4 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Duration (months)</th>
                                <th className="py-3 px-4 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Amount Left (GHC)</th>
                                <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200 dark:divide-gray-600">
                            {loans.map((loan) => (
                                <tr key={loan.loanId} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                                    <td className="py-4 px-4 text-sm font-medium text-gray-900 dark:text-white">
                                        {loan.clientName}
                                    </td>
                                    <td className="py-4 px-4 text-sm text-gray-500 dark:text-gray-300">
                                        {loan.loanId}
                                    </td>
                                    <td className="py-4 px-4 text-sm text-gray-500 dark:text-gray-300 text-right">
                                        {loan.loanAmount.toFixed(2)}
                                    </td>
                                    <td className="py-4 px-4 text-sm text-gray-500 dark:text-gray-300 text-right">
                                        {loan.paymentAmount.toFixed(2)}
                                    </td>
                                    <td className="py-4 px-4 text-sm text-gray-500 dark:text-gray-300 text-right">
                                        {loan.interestRate}
                                    </td>
                                    <td className="py-4 px-4 text-sm text-gray-500 dark:text-gray-300 text-right">
                                        {loan.repaymentTerm}
                                    </td>
                                    <td className="py-4 px-4 text-sm text-gray-500 dark:text-gray-300 text-right">
                                        {loan.amountLeft.toFixed(2)}
                                    </td>
                                    <td className="py-4 px-4 text-sm font-medium">
                                        <div className="flex space-x-2">
                                            <Link 
                                                href={`/dashboard/loans/${loan.loanId}`}
                                                className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-xs transition-colors"
                                            >
                                                Details
                                            </Link>
                                            <button
                                                onClick={() => generateLoanPDF(loan)}
                                                className="bg-purple-600 hover:bg-purple-700 text-white px-3 py-1 rounded text-xs transition-colors"
                                            >
                                                PDF
                                            </button>
                                        </div>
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