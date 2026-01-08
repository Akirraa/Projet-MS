import React from 'react';
import {
    LayoutDashboard,
    Users,
    GraduationCap,
    BookOpen,
    Settings,
    Activity,
    LogOut,
    ShieldCheck
} from 'lucide-react';

const Sidebar = ({ activeTab, setActiveTab, onLogout }) => {
    const menuItems = [
        { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
        { id: 'students', icon: GraduationCap, label: 'Etudiants' },
        { id: 'profs', icon: Users, label: 'Professeurs' },
        { id: 'classes', icon: BookOpen, label: 'Classes' },
        { id: 'monitoring', icon: Activity, label: 'Monitoring' },
    ];

    return (
        <div className="sidebar glass">
            <div className="flex items-center gap-3 mb-10 px-2">
                <div className="p-2 bg-indigo-500 rounded-lg">
                    <ShieldCheck className="text-white" size={24} />
                </div>
                <h2 className="brand text-xl font-bold tracking-tight">EduConnect</h2>
            </div>

            <nav className="flex flex-col gap-2">
                {menuItems.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => setActiveTab(item.id)}
                        className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${activeTab === item.id
                                ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20'
                                : 'text-slate-400 hover:text-white hover:bg-white/5'
                            }`}
                    >
                        <item.icon size={20} />
                        <span className="font-medium">{item.label}</span>
                    </button>
                ))}
            </nav>

            <div className="absolute bottom-10 left-6 right-6">
                <button
                    onClick={onLogout}
                    className="flex items-center gap-3 px-4 py-3 w-full text-slate-400 hover:text-red-400 hover:bg-red-400/10 rounded-xl transition-all"
                >
                    <LogOut size={20} />
                    <span className="font-medium">Déconnexion</span>
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
