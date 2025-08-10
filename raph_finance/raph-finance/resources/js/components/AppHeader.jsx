import React from 'react';

const AppHeader = ({ currentUser }) => {
    return (
        <header className="fixed top-0 left-0 right-0 h-16 bg-white dark:bg-gray-800 shadow-md z-50 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between h-full px-6">
                <div className="flex items-center">
                    <h1 className="text-xl font-semibold text-gray-800 dark:text-white">
                        Microfinance Dashboard
                    </h1>
                </div>
                
                <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                            <span className="text-white text-sm font-medium">
                                {currentUser?.name?.charAt(0)?.toUpperCase() || 'U'}
                            </span>
                        </div>
                        <span className="text-gray-700 dark:text-gray-300 font-medium">
                            {currentUser?.name || 'User'}
                        </span>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default AppHeader;