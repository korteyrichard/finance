import React, { useEffect, useState } from 'react';
import { usePage, router } from '@inertiajs/react';
import { useSelector, useDispatch } from 'react-redux';
import { login, logout } from '@/app/features/authSlice';
import Sidebar from '@/components/Sidebar';
import AppHeader from '@/components/AppHeader';
import DashboardContent from './DashboardContent';
import Users from './Users';
import SingleUser from './SingleUser';
import Clients from './Clients';
import SingleClientPage from './SingleClientPage';
import SingleUserClients from './SingleUserClients';
import AllClients from './AllClients';
import ClientsLoanPage from './ClientsLoanPage';
import Loans from './Loans';
import SingleLoanPage from './SingleLoanPage';
import AllLoansPage from './AllLoansPage';
import AdminSingleLoanPage from './AdminSingleLoanPage';
import Payments from './Payments';
import SinglePaymentPage from './SinglePaymentPage';
import AdminPaymentsPage from './AdminPaymentsPage';
import AdminSinglePaymentPage from './AdminSinglePaymentPage';

// Additional components to match React app structure
const components = {
    DashboardContent,
    Users,
    SingleUser,
    Clients,
    SingleClientPage,
    SingleUserClients,
    LoansPage: Loans,
    SingleLoanPage,
    PaymentsPage: Payments,
    SinglePayment: SinglePaymentPage,
    // Placeholder components for missing ones
    ClientsLoanPage,
    AllClients,
    AllLoansPage,
    AdminSingleLoanPage,
    AdminPaymentsPage,
    AdminSinglePayment: AdminSinglePaymentPage,
    LogsSection: () => <div className="p-6">Logs Section - Coming Soon</div>,
};

const menuItems = [
    { icon: '👥', label: 'Clients', url: '/dashboard/clients' },
    { icon: '💳', label: 'Loans', url: '/dashboard/loans' },
    { icon: '💰', label: 'Payments', url: '/dashboard/payments' },
];

const adminMenuItems = [
    { icon: '👤', label: 'Users', url: '/dashboard/users' },
    { icon: '👥', label: 'All Clients', url: '/dashboard/admin/clients' },
    { icon: '💳', label: 'All Loans', url: '/dashboard/admin/loans' },
    { icon: '💰', label: 'All Payments', url: '/dashboard/admin/payments' },
    { icon: '📋', label: 'Logs', url: '/dashboard/logs' },
];

export default function Dashboard() {
    const { auth, component } = usePage().props;
    const dispatch = useDispatch();
    const user = useSelector((state) => state.auth.user || auth.user);
    const [darkMode, setDarkMode] = useState(false);

    useEffect(() => {
        if (auth.user) {
            dispatch(login({ user: auth.user, token: null }));
        } else {
            dispatch(logout());
            router.visit('/login');
        }
    }, [auth.user, dispatch]);

    const toggleTheme = () => {
        setDarkMode(!darkMode);
    };

    const CurrentComponent = components[component];

    if (!user) {
        return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
    }

    return (
        <div className={`min-h-screen flex ${darkMode ? 'dark' : ''}`}>
            <AppHeader currentUser={user} />
            <Sidebar 
                currentUser={user}
                toggleTheme={toggleTheme}
                menuItems={menuItems}
                adminMenuItems={adminMenuItems}
                darkMode={darkMode}
            />
            <main className="ml-60 mt-16 flex-1 bg-gray-50 dark:bg-gray-900 min-h-[calc(100vh-4rem)] rounded-tl-2xl shadow-lg">
                {CurrentComponent && <CurrentComponent />}
            </main>
        </div>
    );
}
