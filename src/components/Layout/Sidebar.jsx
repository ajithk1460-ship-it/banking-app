import { NavLink } from 'react-router-dom';
import { LayoutDashboard, ArrowRightLeft, CreditCard, Settings, LogOut, Wallet } from 'lucide-react';
import clsx from 'clsx';
import { useAuth } from '../../context/AuthContext';

export function Sidebar() {
    const { logout } = useAuth();

    const links = [
        { to: '/dashboard', label: 'Overview', icon: LayoutDashboard },
        { to: '/transactions', label: 'Transactions', icon: ArrowRightLeft },
        { to: '/transfer', label: 'Transfer', icon: ArrowRightLeft },
        { to: '/cards', label: 'My Cards', icon: CreditCard },
        { to: '/settings', label: 'Settings', icon: Settings },
    ];

    return (
        <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col fixed h-full transition-all duration-300">
            <div className="p-6 flex items-center gap-3 text-white">
                <div className="bg-emerald-500 p-2 rounded-lg">
                    <Wallet className="w-6 h-6" />
                </div>
                <span className="font-bold text-xl tracking-tight">NeoBank</span>
            </div>

            <nav className="flex-1 px-3 py-4 space-y-1">
                {links.map((link) => (
                    <NavLink
                        key={link.to}
                        to={link.to}
                        className={({ isActive }) => clsx(
                            'flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200',
                            isActive
                                ? 'bg-emerald-600/10 text-emerald-400 font-medium'
                                : 'hover:bg-slate-800 hover:text-white'
                        )}
                    >
                        <link.icon className="w-5 h-5" />
                        {link.label}
                    </NavLink>
                ))}
            </nav>

            <div className="p-4 border-t border-slate-800">
                <button
                    onClick={logout}
                    className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-red-400 hover:bg-red-400/10 transition-colors"
                >
                    <LogOut className="w-5 h-5" />
                    Sign Out
                </button>
            </div>
        </aside>
    );
}
