import React from 'react';
import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    Layers,
    Activity,
    GraduationCap,
    ChevronRight,
    Search,
    Bell
} from 'lucide-react';

const Shell = ({ children }) => {
    const navItems = [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, path: '/' },
        { id: 'academy', label: 'Académie', icon: Layers, path: '/academy' },
        { id: 'monitoring', label: 'Monitoring', icon: Activity, path: '/monitoring' },
    ];

    return (
        <div className="flex bg-bg min-h-screen">
            <aside className="sidebar-floating glass p-7 border-r border-white/5">
                <div className="flex items-center gap-4 mb-14 px-2">
                    <div className="p-2.5 bg-gradient-to-br from-indigo-500 to-accent rounded-xl shadow-lg shadow-accent/20">
                        <GraduationCap size={26} className="text-white" />
                    </div>
                    <div>
                        <h2 className="text-lg font-black text-white leading-none">EduConnect</h2>
                        <span className="text-[9px] uppercase font-black text-accent tracking-widest mt-1 block">Platform</span>
                    </div>
                </div>

                <nav className="flex flex-col gap-3">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.id}
                            to={item.path}
                            className={({ isActive }) =>
                                `nav-link group ${isActive ? 'active' : ''}`
                            }
                        >
                            <item.icon size={20} className="transition-transform duration-500 group-hover:scale-110" />
                            <span className="flex-grow text-left">{item.label}</span>
                            <ChevronRight size={14} className="opacity-40" />
                        </NavLink>
                    ))}
                </nav>

                <div className="mt-auto px-1">
                    <div className="bg-white/5 border border-white/5 p-4 rounded-xl">
                        <div className="flex items-center gap-2 mb-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                            <span className="text-[9px] font-black uppercase text-text-muted">Système Ouvert</span>
                        </div>
                        <p className="text-[10px] text-text-muted font-bold line-clamp-1">Instance Collaborative</p>
                        <p className="text-xs font-black text-white">v1.3.0-OPEN</p>
                    </div>
                </div>
            </aside>

            {/* High-End Top Bar */}
            <header className="fixed top-0 right-0 left-[320px] h-24 flex items-center justify-between px-10 z-40 bg-bg/50 backdrop-blur-md border-b border-white/[0.03]">
                <div className="flex items-center gap-4 w-full max-w-lg relative group">
                    <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-text-muted group-focus-within:text-accent transition-colors" size={18} />
                    <input
                        placeholder="Recherche intelligente..."
                        className="w-full bg-white/[0.03] border-none rounded-xl h-12 pl-12 text-sm text-white focus:ring-1 focus:ring-accent/30 transition-all font-medium"
                    />
                </div>

                <div className="flex items-center gap-5">
                    <button className="p-2.5 rounded-xl hover:bg-white/5 text-text-muted transition-colors relative">
                        <Bell size={20} />
                        <span className="absolute top-2.5 right-2.5 w-1.5 h-1.5 bg-accent rounded-full border border-bg" />
                    </button>
                    <div className="flex items-center gap-4 pl-5 ml-2 border-l border-white/10">
                        <div className="text-right hidden sm:block">
                            <p className="text-[10px] font-black text-accent uppercase tracking-tighter">Accès Libre</p>
                            <p className="text-sm font-black text-white">Guest_User</p>
                        </div>
                        <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-accent to-purple-600 flex items-center justify-center font-black text-white shadow-lg shadow-accent/20 text-xs">
                            OPEN
                        </div>
                    </div>
                </div>
            </header>

            <main className="main-wrapper w-full">
                {children}
            </main>
        </div>
    );
};

export default Shell;
