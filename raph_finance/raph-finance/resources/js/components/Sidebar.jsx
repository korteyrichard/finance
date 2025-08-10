import React from 'react';
import { Link, router } from '@inertiajs/react';
import { useDispatch } from 'react-redux';
import { logout } from '@/app/features/authSlice';

const Sidebar = ({ currentUser, toggleTheme, menuItems, adminMenuItems, darkMode }) => {
    const dispatch = useDispatch();
    const isAdmin = currentUser?.role === 'ADMIN';

    const handleLogout = () => {
        router.post('/logout', {}, {
            onSuccess: () => {
                dispatch(logout());
                router.visit('/login');
            }
        });
    };

    return (
        <aside className="fixed left-0 top-16 w-60 h-[calc(100vh-4rem)] bg-white dark:bg-gray-800 shadow-lg overflow-y-auto border-r border-gray-200 dark:border-gray-700">
            {/* Logo Section */}
            <div className="p-4 flex items-center justify-center border-b border-gray-200 dark:border-gray-700">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-lg">MF</span>
                </div>
            </div>

            {/* Main Menu */}
            <nav className="p-4">
                <ul className="space-y-2">
                    {menuItems.map((item, index) => (
                        <li key={index}>
                            <Link 
                                href={item.url} 
                                className="flex items-center px-4 py-3 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors group"
                            >
                                <span className="mr-3 text-blue-600 dark:text-blue-400 group-hover:text-blue-700 dark:group-hover:text-blue-300">
                                    {item.icon}
                                </span>
                                <span className="font-medium">{item.label}</span>
                            </Link>
                        </li>
                    ))}
                </ul>

                {/* Admin Menu */}
                {isAdmin && (
                    <div className="mt-8">
                        <h3 className="px-4 mb-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                            Admin
                        </h3>
                        <ul className="space-y-2">
                            {adminMenuItems.map((item, index) => (
                                <li key={index}>
                                    <Link 
                                        href={item.url} 
                                        className="flex items-center px-4 py-3 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors group"
                                    >
                                        <span className="mr-3 text-blue-600 dark:text-blue-400 group-hover:text-blue-700 dark:group-hover:text-blue-300">
                                            {item.icon}
                                        </span>
                                        <span className="font-medium">{item.label}</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </nav>

            {/* User Section */}
            <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
                <div className="mb-3">
                    <p className="text-sm font-medium text-gray-900 dark:text-white">{currentUser?.name}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{currentUser?.email}</p>
                </div>
                
                <div className="flex items-center justify-between mb-3">
                    <span className="text-sm text-gray-700 dark:text-gray-300">Dark Mode</span>
                    <button 
                        onClick={toggleTheme}
                        className="relative inline-flex h-6 w-11 items-center rounded-full bg-gray-200 dark:bg-gray-600 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                    >
                        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${darkMode ? 'translate-x-6' : 'translate-x-1'}`} />
                    </button>
                </div>
                
                <button 
                    onClick={handleLogout}
                    className="flex items-center w-full px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                >
                    <span className="mr-3">🚪</span>
                    Logout
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;