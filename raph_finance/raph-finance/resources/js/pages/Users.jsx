import React, { useState, useEffect } from 'react';
import { Link, router } from '@inertiajs/react';
import { useSelector } from 'react-redux';

export default function Users() {
    const user = useSelector((state) => state.auth.user);
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(5);
    const [newUser, setNewUser] = useState({
        userName: '',
        password: '',
        firstName: '',
        lastName: '',
        email: ''
    });
    const [success, setSuccess] = useState('');
    const [error, setError] = useState('');

    useEffect(() => {
        // Mock data - in real app this would come from server
        setTimeout(() => {
            setUsers([
                { userId: 1, userName: 'john_doe', role: 'ADMIN', firstName: 'John', lastName: 'Doe', email: 'john@example.com' },
                { userId: 2, userName: 'jane_smith', role: 'USER', firstName: 'Jane', lastName: 'Smith', email: 'jane@example.com' },
                { userId: 3, userName: 'bob_wilson', role: 'USER', firstName: 'Bob', lastName: 'Wilson', email: 'bob@example.com' },
                { userId: 4, userName: 'alice_johnson', role: 'USER', firstName: 'Alice', lastName: 'Johnson', email: 'alice@example.com' },
                { userId: 5, userName: 'carol_davis', role: 'ADMIN', firstName: 'Carol', lastName: 'Davis', email: 'carol@example.com' },
                { userId: 6, userName: 'david_brown', role: 'USER', firstName: 'David', lastName: 'Brown', email: 'david@example.com' }
            ]);
            setLoading(false);
        }, 1000);
    }, []);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setNewUser(prevData => ({ ...prevData, [name]: value }));
    };

    const handleDeleteUser = (userId) => {
        if (window.confirm('Are you sure you want to delete this user?')) {
            router.delete(`/users/${userId}`, {
                onSuccess: () => {
                    setUsers(prevUsers => prevUsers.filter(user => user.userId !== userId));
                    setSuccess('User deleted successfully');
                    setTimeout(() => setSuccess(''), 3000);
                },
                onError: () => {
                    setError('Failed to delete user. Please try again.');
                    setTimeout(() => setError(''), 3000);
                }
            });
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        router.post('/users', newUser, {
            onSuccess: (response) => {
                setSuccess('New user created!');
                setUsers(prevUsers => [...prevUsers, { ...newUser, userId: Date.now() }]);
                setNewUser({
                    userName: '',
                    password: '',
                    firstName: '',
                    lastName: '',
                    email: ''
                });
                setTimeout(() => setSuccess(''), 3000);
            },
            onError: () => {
                setError('Failed to create user. Please try again.');
                setTimeout(() => setError(''), 3000);
            }
        });
    };

    const handleChangePage = (newPage) => {
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (value) => {
        setRowsPerPage(parseInt(value, 10));
        setPage(0);
    };

    const paginatedUsers = users.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);
    const totalPages = Math.ceil(users.length / rowsPerPage);

    if (loading) {
        return (
            <div className="p-6 flex justify-center items-center h-96">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                <span className="ml-2 text-gray-600 dark:text-gray-300">Loading users...</span>
            </div>
        );
    }

    return (
        <div className="p-6">
            <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">USERS</h1>
            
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
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left side: Users table */}
                <div className="lg:col-span-2">
                    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="min-w-full">
                                <thead className="bg-gray-50 dark:bg-gray-700">
                                    <tr>
                                        <th className="py-3 px-4 text-center text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Username</th>
                                        <th className="py-3 px-4 text-center text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Role</th>
                                        <th className="py-3 px-4 text-center text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">First Name</th>
                                        <th className="py-3 px-4 text-center text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Last Name</th>
                                        <th className="py-3 px-4 text-center text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Email</th>
                                        <th className="py-3 px-4 text-center text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200 dark:divide-gray-600">
                                    {paginatedUsers.map((user) => (
                                        <tr key={user.userId} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                                            <td className="py-3 px-4 text-center text-sm font-medium text-gray-900 dark:text-white">
                                                <Link 
                                                    href={`/dashboard/users/${user.userId}`}
                                                    className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
                                                >
                                                    {user.userName}
                                                </Link>
                                            </td>
                                            <td className="py-3 px-4 text-center text-sm text-gray-500 dark:text-gray-300">
                                                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                                    user.role === 'ADMIN' 
                                                        ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200' 
                                                        : 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                                                }`}>
                                                    {user.role}
                                                </span>
                                            </td>
                                            <td className="py-3 px-4 text-center text-sm text-gray-500 dark:text-gray-300">{user.firstName}</td>
                                            <td className="py-3 px-4 text-center text-sm text-gray-500 dark:text-gray-300">{user.lastName}</td>
                                            <td className="py-3 px-4 text-center text-sm text-gray-500 dark:text-gray-300">{user.email}</td>
                                            <td className="py-3 px-4 text-center text-sm font-medium">
                                                <button 
                                                    onClick={() => handleDeleteUser(user.userId)}
                                                    className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300 p-1"
                                                    title="Delete user"
                                                >
                                                    🗑️
                                                </button>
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
                                    {page * rowsPerPage + 1}-{Math.min((page + 1) * rowsPerPage, users.length)} of {users.length}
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
                </div>
                
                {/* Right side: Create new user form */}
                <div className="lg:col-span-1">
                    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                        <h2 className="text-lg font-bold text-gray-800 dark:text-white mb-4">Create New User</h2>
                        
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                    Username
                                </label>
                                <input
                                    type="text"
                                    name="userName"
                                    value={newUser.userName}
                                    onChange={handleInputChange}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                    required
                                />
                            </div>
                            
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                    Password
                                </label>
                                <input
                                    type="password"
                                    name="password"
                                    value={newUser.password}
                                    onChange={handleInputChange}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                    required
                                />
                            </div>
                            
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                    First Name
                                </label>
                                <input
                                    type="text"
                                    name="firstName"
                                    value={newUser.firstName}
                                    onChange={handleInputChange}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                    required
                                />
                            </div>
                            
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                    Last Name
                                </label>
                                <input
                                    type="text"
                                    name="lastName"
                                    value={newUser.lastName}
                                    onChange={handleInputChange}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                    required
                                />
                            </div>
                            
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                    Email
                                </label>
                                <input
                                    type="email"
                                    name="email"
                                    value={newUser.email}
                                    onChange={handleInputChange}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                    required
                                />
                            </div>
                            
                            <button
                                type="submit"
                                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md transition-colors"
                            >
                                Create User
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
