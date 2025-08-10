import React, { useState, useEffect } from 'react';
import { Link, usePage, router } from '@inertiajs/react';
import { useSelector } from 'react-redux';

export default function SingleUser() {
    const { userId } = usePage().props;
    const currentUser = useSelector((state) => state.auth.user);
    
    // Mock user data - in real app this would come from server
    const [user, setUser] = useState({
        userId: userId || 1,
        userName: 'john_doe',
        role: 'ADMIN',
        firstName: 'John',
        lastName: 'Doe',
        email: 'john@example.com'
    });
    
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        userName: '',
        password: '',
        firstName: '',
        lastName: '',
        email: ''
    });
    const [success, setSuccess] = useState('');
    const [error, setError] = useState('');
    
    useEffect(() => {
        // Initialize form data with user data
        setFormData({
            userName: user.userName,
            password: '', // Initially blank for password
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email
        });
    }, [user]);
    
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevData => ({ ...prevData, [name]: value }));
    };
    
    const handleUpdate = (e) => {
        e.preventDefault();
        
        router.put(`/users/${userId}`, formData, {
            onSuccess: () => {
                setUser({ ...user, ...formData });
                setSuccess('User updated successfully!');
                setTimeout(() => setSuccess(''), 3000);
            },
            onError: () => {
                setError('Error updating user. Please try again.');
                setTimeout(() => setError(''), 3000);
            }
        });
    };
    
    const handleDelete = () => {
        if (window.confirm('Are you sure you want to delete this user?')) {
            router.delete(`/users/${userId}`, {
                onSuccess: () => {
                    setSuccess('User deleted successfully!');
                    setTimeout(() => {
                        router.visit('/dashboard/users');
                    }, 1500);
                },
                onError: () => {
                    setError('Failed to delete user. Please try again.');
                    setTimeout(() => setError(''), 3000);
                }
            });
        }
    };
    
    if (loading) {
        return (
            <div className="p-6 flex justify-center items-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                <span className="ml-2 text-gray-600 dark:text-gray-300">Loading...</span>
            </div>
        );
    }
    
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
            
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                {/* Left side: User details and delete button */}
                <div className="lg:col-span-2">
                    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                        <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-4">User Information</h2>
                        
                        <div className="space-y-3">
                            <div>
                                <span className="font-medium text-gray-600 dark:text-gray-300">Username: </span>
                                <span className="text-gray-800 dark:text-white">{user.userName}</span>
                            </div>
                            <div>
                                <span className="font-medium text-gray-600 dark:text-gray-300">Role: </span>
                                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                    user.role === 'ADMIN' 
                                        ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200' 
                                        : 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                                }`}>
                                    {user.role}
                                </span>
                            </div>
                            <div>
                                <span className="font-medium text-gray-600 dark:text-gray-300">First Name: </span>
                                <span className="text-gray-800 dark:text-white">{user.firstName}</span>
                            </div>
                            <div>
                                <span className="font-medium text-gray-600 dark:text-gray-300">Last Name: </span>
                                <span className="text-gray-800 dark:text-white">{user.lastName}</span>
                            </div>
                            <div>
                                <span className="font-medium text-gray-600 dark:text-gray-300">Email: </span>
                                <span className="text-gray-800 dark:text-white">{user.email}</span>
                            </div>
                        </div>
                        
                        <div className="mt-6 space-y-3">
                            <Link 
                                href={`/dashboard/users/${user.userId}/clients`}
                                className="block bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-center transition-colors"
                            >
                                Get User Clients
                            </Link>
                            
                            <button
                                onClick={handleDelete}
                                className="w-full bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg flex items-center justify-center transition-colors"
                            >
                                <span className="mr-2">🗑️</span>
                                Delete User
                            </button>
                        </div>
                    </div>
                </div>
                
                {/* Right side: Form for updating user details */}
                <div className="lg:col-span-3">
                    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                        <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-4">Update User Information</h2>
                        
                        <form onSubmit={handleUpdate} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                    Username
                                </label>
                                <input
                                    type="text"
                                    name="userName"
                                    value={formData.userName}
                                    onChange={handleInputChange}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                />
                            </div>
                            
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                    Password
                                </label>
                                <input
                                    type="password"
                                    name="password"
                                    value={formData.password}
                                    onChange={handleInputChange}
                                    placeholder="Leave blank to keep current password"
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                />
                            </div>
                            
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                    First Name
                                </label>
                                <input
                                    type="text"
                                    name="firstName"
                                    value={formData.firstName}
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
                                    value={formData.lastName}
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
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                />
                            </div>
                            
                            <button
                                type="submit"
                                className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-6 rounded-md transition-colors"
                            >
                                Update User
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}