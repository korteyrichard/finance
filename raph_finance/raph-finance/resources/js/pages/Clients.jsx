import React, { useState } from 'react';
import { Link, router } from '@inertiajs/react';
import { useSelector } from 'react-redux';

const ClientForm = ({ onClientAdded }) => {
    const user = useSelector((state) => state.auth.user);
    
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        dateOfBirth: '',
        gender: '',
        idNumber: '',
        email: '',
        phone: '',
        address: '',
    });
    
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});
    const [serverError, setServerError] = useState('');
    const [success, setSuccess] = useState(false);
    const [open, setOpen] = useState(false);
    
    const handleClickOpen = () => setOpen(true);
    const handleClose = () => {
        setOpen(false);
        resetForm();
    };
    
    const resetForm = () => {
        setFormData({
            firstName: '',
            lastName: '',
            dateOfBirth: '',
            gender: '',
            idNumber: '',
            email: '',
            phone: '',
            address: '',
        });
        setErrors({});
        setServerError('');
    };
    
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
        if (errors[name]) {
            setErrors({ ...errors, [name]: '' });
        }
    };
    
    const validateForm = () => {
        let tempErrors = {};
        let isValid = true;
        
        if (!formData.firstName.trim()) {
            tempErrors.firstName = 'First name is required';
            isValid = false;
        }
        if (!formData.lastName.trim()) {
            tempErrors.lastName = 'Last name is required';
            isValid = false;
        }
        if (!formData.email.trim()) {
            tempErrors.email = 'Email is required';
            isValid = false;
        }
        
        setErrors(tempErrors);
        return isValid;
    };
    
    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!validateForm()) return;
        
        setLoading(true);
        
        try {
            router.post('/clients', formData, {
                onSuccess: () => {
                    setSuccess(true);
                    setTimeout(() => {
                        handleClose();
                        if (onClientAdded) onClientAdded();
                    }, 1500);
                },
                onError: (errors) => {
                    setServerError('Client creation failed. Please try again.');
                }
            });
        } catch (error) {
            setServerError('An unexpected error occurred.');
        } finally {
            setLoading(false);
        }
    };
    
    return (
        <>
            <div className="mb-4 flex justify-end">
                <button 
                    onClick={handleClickOpen}
                    className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center"
                >
                    <span className="mr-2">+</span>
                    Add New Client
                </button>
            </div>
            
            {open && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-xl font-bold text-gray-800 dark:text-white">Add New Client</h2>
                            <button onClick={handleClose} className="text-gray-500 hover:text-gray-700">
                                ✕
                            </button>
                        </div>
                        
                        {serverError && (
                            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                                {serverError}
                            </div>
                        )}
                        
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                        First Name *
                                    </label>
                                    <input
                                        type="text"
                                        name="firstName"
                                        value={formData.firstName}
                                        onChange={handleChange}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                    />
                                    {errors.firstName && <p className="text-red-500 text-sm mt-1">{errors.firstName}</p>}
                                </div>
                                
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                        Last Name *
                                    </label>
                                    <input
                                        type="text"
                                        name="lastName"
                                        value={formData.lastName}
                                        onChange={handleChange}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                    />
                                    {errors.lastName && <p className="text-red-500 text-sm mt-1">{errors.lastName}</p>}
                                </div>
                                
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                        Date of Birth
                                    </label>
                                    <input
                                        type="date"
                                        name="dateOfBirth"
                                        value={formData.dateOfBirth}
                                        onChange={handleChange}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                    />
                                </div>
                                
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                        Gender
                                    </label>
                                    <select
                                        name="gender"
                                        value={formData.gender}
                                        onChange={handleChange}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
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
                                        value={formData.idNumber}
                                        onChange={handleChange}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                    />
                                </div>
                                
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                        Email *
                                    </label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                    />
                                    {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                                </div>
                                
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                        Phone
                                    </label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                    />
                                </div>
                            </div>
                            
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                    Address
                                </label>
                                <textarea
                                    name="address"
                                    value={formData.address}
                                    onChange={handleChange}
                                    rows={3}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                />
                            </div>
                            
                            <div className="flex justify-end space-x-3 pt-4">
                                <button
                                    type="button"
                                    onClick={handleClose}
                                    className="px-4 py-2 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:opacity-50"
                                >
                                    {loading ? 'Creating...' : 'Create Client'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
            
            {success && (
                <div className="fixed bottom-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg">
                    Client created successfully!
                </div>
            )}
        </>
    );
};

export default function Clients() {
    const [clients, setClients] = useState([
        { 
            id: 1, 
            firstName: 'Alice', 
            lastName: 'Johnson', 
            email: 'alice@example.com', 
            phone: '123-456-7890',
            dateOfBirth: '1990-05-15',
            gender: 'Female',
            idNumber: 'ID123456',
            address: '123 Main St, City'
        },
        { 
            id: 2, 
            firstName: 'Bob', 
            lastName: 'Wilson', 
            email: 'bob@example.com', 
            phone: '098-765-4321',
            dateOfBirth: '1985-08-22',
            gender: 'Male',
            idNumber: 'ID789012',
            address: '456 Oak Ave, Town'
        },
    ]);
    
    const formatDate = (dateString) => {
        if (!dateString) return '';
        return new Date(dateString).toLocaleDateString();
    };
    
    const refreshClients = () => {
        // This would normally fetch from server
        console.log('Refreshing clients...');
    };
    
    return (
        <div className="p-6">
            <div className="text-center mb-6">
                <h1 className="text-3xl font-bold text-gray-800 dark:text-white">All Clients</h1>
            </div>
            
            <ClientForm onClientAdded={refreshClients} />
            
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="min-w-full">
                        <thead className="bg-gray-50 dark:bg-gray-700">
                            <tr>
                                <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">First Name</th>
                                <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Last Name</th>
                                <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Date of Birth</th>
                                <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Gender</th>
                                <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">ID Number</th>
                                <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Email</th>
                                <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Phone</th>
                                <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Address</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200 dark:divide-gray-600">
                            {clients.map((client) => (
                                <tr key={client.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                                    <td className="py-4 px-6 text-sm font-medium text-gray-900 dark:text-white">
                                        <Link 
                                            href={`/dashboard/clients/${client.id}`}
                                            className="text-green-600 hover:text-green-800 dark:text-green-400"
                                        >
                                            {client.firstName}
                                        </Link>
                                    </td>
                                    <td className="py-4 px-6 text-sm text-gray-500 dark:text-gray-300">{client.lastName}</td>
                                    <td className="py-4 px-6 text-sm text-gray-500 dark:text-gray-300">{formatDate(client.dateOfBirth)}</td>
                                    <td className="py-4 px-6 text-sm text-gray-500 dark:text-gray-300">{client.gender}</td>
                                    <td className="py-4 px-6 text-sm text-gray-500 dark:text-gray-300">{client.idNumber}</td>
                                    <td className="py-4 px-6 text-sm text-gray-500 dark:text-gray-300">{client.email}</td>
                                    <td className="py-4 px-6 text-sm text-gray-500 dark:text-gray-300">{client.phone}</td>
                                    <td className="py-4 px-6 text-sm text-gray-500 dark:text-gray-300">{client.address}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
