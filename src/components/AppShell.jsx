import { NavLink, Outlet } from 'react-router-dom';
import {
    LayoutDashboard,
    Code2,
    ClipboardCheck,
    BookOpen,
    UserCircle
} from 'lucide-react';

const AppShell = () => {
    const navItems = [
        { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
        { label: 'Practice', path: '/practice', icon: Code2 },
        { label: 'AI Assessment', path: '/assessments', icon: ClipboardCheck },
        { label: 'Analysis History', path: '/resources', icon: BookOpen },
        { label: 'Profile', path: '/profile', icon: UserCircle },
    ];

    return (
        <div className="flex h-screen bg-slate-50 text-gray-900 font-sans">
            {/* Sidebar */}
            <aside className="w-64 bg-white border-r border-gray-100 flex flex-col">
                <div className="p-8">
                    <h2 className="text-2xl font-black text-primary tracking-tighter italic">P. PREP</h2>
                </div>
                <nav className="flex-1 px-4 space-y-2">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) =>
                                `flex items-center gap-3 px-4 py-3 rounded-2xl transition-all font-semibold ${isActive
                                    ? 'bg-primary text-white shadow-lg shadow-primary/25'
                                    : 'text-gray-500 hover:bg-slate-50 hover:text-primary'
                                }`
                            }
                        >
                            <item.icon size={22} />
                            <span>{item.label}</span>
                        </NavLink>
                    ))}
                </nav>
            </aside>

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col overflow-hidden">
                {/* Header */}
                <header className="h-20 bg-white border-b border-gray-100 flex items-center justify-between px-10">
                    <h1 className="text-xl font-bold text-gray-800">Placement Prep Dashboard</h1>
                    <div className="flex items-center gap-4">
                        <span className="text-sm font-medium text-gray-500">Alex Johnson</span>
                        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary to-indigo-400 border-2 border-white shadow-md"></div>
                    </div>
                </header>

                {/* Scrollable Content */}
                <main className="flex-1 overflow-y-auto p-10">
                    <div className="max-w-6xl mx-auto">
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    );
};

export default AppShell;
