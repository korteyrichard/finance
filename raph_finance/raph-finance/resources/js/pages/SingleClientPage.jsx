import React, { useState, useEffect } from 'react';
import { Link, usePage, router } from '@inertiajs/react';
import { useSelector } from 'react-redux';

export default function SingleClientPage() {
    const { clientId } = usePage().props;
    const user = useSelector((state) => state.auth.user);
    
    // Mock client data - in real app this would come from server
    const [client, setClient] = useState({
        id: clientId || 1,
        firstName: 'Alice',
        lastName: 'Johnson',
        dateOfBirth: '1990-05-15',
        gender: 'Female',
        idNumber: 'ID123456',
        email: 'alice@example.com',
        phone: '123-456-7890',
        address: '123 Main St, City'
    });
    
    const [editedClient, setEditedClient] = useState(client);
    const [newLoan, setNewLoan] = useState({
        loanAmount: '',
        interestRate: '',
        duration: '',
        startDate: '',
        endDate: ''
    });
    const [isLoanSubmitting, setIsLoanSubmitting] = useState(false);
    const [success, setSuccess] = useState('');
    const [error, setError] = useState('');
    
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
    
    const handleInputChange = (e) => {
        setEditedClient({ ...editedClient, [e.target.name]: e.target.value });
    };
    
    const handleSubmit = (e) => {
        e.preventDefault();
        
        router.put(`/clients/${clientId}`, editedClient, {
            onSuccess: () => {
                setClient(editedClient);
                setSuccess('Client updated successfully!');
                setTimeout(() => setSuccess(''), 3000);
            },
            onError: () => {
                setError('Failed to update client. Please try again.');
                setTimeout(() => setError(''), 3000);
            }
        });
    };
    
    const handleLoanInputChange = (e) => {
        const { name, value } = e.target;
        const updatedLoan = { ...newLoan, [name]: value };
        
        // Auto-calculate end date when start date or duration changes
        if ((name === 'startDate' || name === 'duration') && updatedLoan.startDate && updatedLoan.duration) {
            const startDate = new Date(updatedLoan.startDate);
            const endDate = new Date(startDate);
            endDate.setMonth(endDate.getMonth() + parseInt(updatedLoan.duration));
            updatedLoan.endDate = endDate.toISOString().split('T')[0];
        }
        
        setNewLoan(updatedLoan);
    };
    
    const handleLoanSubmit = (e) => {
        e.preventDefault();
        
        if (!newLoan.loanAmount || !newLoan.interestRate || !newLoan.duration || !newLoan.startDate) {
            setError('Please fill in all required loan fields.');
            setTimeout(() => setError(''), 3000);
            return;
        }
        
        setIsLoanSubmitting(true);
        
        const loanData = {
            ...newLoan,
            loanAmount: parseFloat(newLoan.loanAmount),
            interestRate: parseFloat(newLoan.interestRate),
            duration: parseInt(newLoan.duration, 10)
        };
        
        router.post(`/loans`, { ...loanData, clientId }, {
            onSuccess: () => {
                setSuccess('Loan created successfully!');
                setNewLoan({
                    loanAmount: '',
                    interestRate: '',
                    duration: '',
                    startDate: '',
                    endDate: ''
                });
                setTimeout(() => setSuccess(''), 3000);
            },
            onError: () => {
                setError('Failed to create loan. Please try again.');
                setTimeout(() => setError(''), 3000);
            },
            onFinish: () => setIsLoanSubmitting(false)
        });
    };
    
    return (
        <div className="p-6">
            {success && (
                <div className="mb-4 bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">
                    {success}
                </div>
            )}
            
            {error && (
                <div className="mb-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
                    {error}
                </div>
            )}
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Left section - Client details */}
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                    <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-4">Client Details</h2>
                    
                    <div className="space-y-3">
                        <div className="flex justify-between py-2 border-b border-gray-200 dark:border-gray-600">
                            <span className="font-medium text-gray-600 dark:text-gray-300">First Name:</span>
                            <span className="text-gray-800 dark:text-white">{client.firstName}</span>
                        </div>
                        <div className="flex justify-between py-2 border-b border-gray-200 dark:border-gray-600">
                            <span className="font-medium text-gray-600 dark:text-gray-300">Last Name:</span>
                            <span className="text-gray-800 dark:text-white">{client.lastName}</span>
                        </div>
                        <div className="flex justify-between py-2 border-b border-gray-200 dark:border-gray-600">
                            <span className="font-medium text-gray-600 dark:text-gray-300">Date of Birth:</span>
                            <span className="text-gray-800 dark:text-white">{formatDate(client.dateOfBirth)}</span>
                        </div>
                        <div className="flex justify-between py-2 border-b border-gray-200 dark:border-gray-600">
                            <span className="font-medium text-gray-600 dark:text-gray-300">Gender:</span>
                            <span className="text-gray-800 dark:text-white">{client.gender}</span>
                        </div>
                        <div className="flex justify-between py-2 border-b border-gray-200 dark:border-gray-600">
                            <span className="font-medium text-gray-600 dark:text-gray-300">ID Number:</span>
                            <span className="text-gray-800 dark:text-white">{client.idNumber}</span>
                        </div>
                        <div className="flex justify-between py-2 border-b border-gray-200 dark:border-gray-600">
                            <span className="font-medium text-gray-600 dark:text-gray-300">Email:</span>
                            <span className="text-gray-800 dark:text-white">{client.email}</span>
                        </div>
                        <div className="flex justify-between py-2 border-b border-gray-200 dark:border-gray-600">
                            <span className="font-medium text-gray-600 dark:text-gray-300">Phone:</span>
                            <span className="text-gray-800 dark:text-white">{client.phone}</span>
                        </div>
                        <div className="flex justify-between py-2 border-b border-gray-200 dark:border-gray-600">
                            <span className="font-medium text-gray-600 dark:text-gray-300">Address:</span>
                            <span className="text-gray-800 dark:text-white">{client.address}</span>
                        </div>
                    </div>
                    
                    <div className="mt-6">
                        <Link 
                            href={`/dashboard/clients/${client.id}/loans`}
                            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg inline-block"
                        >
                            View Loans
                        </Link>
                    </div>
                </div>
                
                {/* Right section - Update form */}
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                    <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-4">Update Client</h2>
                    
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                First Name
                            </label>
                            <input
                                type="text"
                                name="firstName"
                                value={editedClient.firstName || ''}
                                onChange={handleInputChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                            />
                        </div>
                        
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                Last Name
                            </label>
                            <input
                                type="text"
                                name="lastName"
                                value={editedClient.lastName || ''}
                                onChange={handleInputChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                            />
                        </div>
                        
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                Date of Birth
                            </label>
                            <input
                                type="date"
                                name="dateOfBirth"
                                value={editedClient.dateOfBirth || ''}
                                onChange={handleInputChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                            />
                        </div>
                        
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                Gender
                            </label>
                            <select
                                name="gender"
                                value={editedClient.gender || ''}
                                onChange={handleInputChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                            >
                                <option value="">Select Gender</option>
                                <option value="Male">Male</option>
                                <option value="Female">Female</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>
                        
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                ID Number
                            </label>
                            <input
                                type="text"
                                name="idNumber"
                                value={editedClient.idNumber || ''}
                                onChange={handleInputChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                            />
                        </div>
                        
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                Email
                            </label>
                            <input
                                type="email"
                                name="email"
                                value={editedClient.email || ''}
                                onChange={handleInputChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                            />
                        </div>
                        
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                Phone
                            </label>
                            <input
                                type="tel"
                                name="phone"
                                value={editedClient.phone || ''}
                                onChange={handleInputChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                            />
                        </div>
                        
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                Address
                            </label>
                            <textarea
                                name="address"
                                value={editedClient.address || ''}
                                onChange={handleInputChange}
                                rows={3}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                            />
                        </div>
                        
                        <button
                            type="submit"
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md transition-colors"
                        >
                            Update Client
                        </button>
                    </form>
                </div>
            </div>
            
            {/* Bottom section - Create Loan Form */}
            <div className="mt-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">Create New Loan</h2>
                
                <form onSubmit={handleLoanSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                            Loan Amount *
                        </label>
                        <input
                            type="number"
                            name="loanAmount"
                            value={newLoan.loanAmount}
                            onChange={handleLoanInputChange}
                            step="0.01"
                            required
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                        />
                    </div>
                    
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                            Interest Rate (%) *
                        </label>
                        <input
                            type="number"
                            name="interestRate"
                            value={newLoan.interestRate}
                            onChange={handleLoanInputChange}
                            step="0.01"
                            required
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                        />
                    </div>
                    
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                            Duration (months) *
                        </label>
                        <input
                            type="number"
                            name="duration"
                            value={newLoan.duration}
                            onChange={handleLoanInputChange}
                            required
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                        />
                    </div>
                    
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                            Start Date *
                        </label>
                        <input
                            type="date"
                            name="startDate"
                            value={newLoan.startDate}
                            onChange={handleLoanInputChange}
                            required
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                        />
                    </div>
                    
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                            End Date
                        </label>
                        <input
                            type="date"
                            name="endDate"
                            value={newLoan.endDate}
                            onChange={handleLoanInputChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                        />
                    </div>
                    
                    <div className="flex items-end">
                        <button
                            type="submit"
                            disabled={isLoanSubmitting}
                            className="w-full bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-md transition-colors disabled:opacity-50"
                        >
                            {isLoanSubmitting ? 'Creating...' : 'Create Loan'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}