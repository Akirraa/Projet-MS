import React, { useState, useEffect } from 'react';
import { Activity, Users, ShieldCheck, Cpu, Globe, Zap, Server, ArrowUpRight, Loader2 } from 'lucide-react';
import api from '../api';

const DashboardView = () => {
    const [healthData, setHealthData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchHealth = async () => {
            try {
                // Fetch global health from Gateway Actuator
                // Note: We might need to ensure /actuator/health is open in RouteValidator
                const response = await api.get('/actuator/health');
                setHealthData(response.data);
                setError(null);
            } catch (err) {
                console.error("Failed to fetch health data:", err);
                // Keep trying but show error if first time
                if (!healthData) setError("Impossible de charger les métriques temps-réel.");
            } finally {
                setLoading(false);
            }
        };

        fetchHealth();
        const interval = setInterval(fetchHealth, 10000); // Update every 10s
        return () => clearInterval(interval);
    }, []);

    // Derived stats
    const services = [
        { id: 'gateway', name: 'API Gateway (Edge)', key: 'gateway', color: 'bg-emerald-500' },
        { id: 'gestionetudiants', name: 'Gestion Étudiants', key: 'gestionetudiants', color: 'bg-accent' },
        { id: 'gestionprof', name: 'Gestion Professeurs', key: 'gestionprof', color: 'bg-purple-500' },
        { id: 'gestionclasses', name: 'Gestion Classes', key: 'gestionclasses', color: 'bg-amber-500' },
        { id: 'gestionsurveillants', name: 'Gestion Surveillants', key: 'gestionsurveillants', color: 'bg-rose-500' },
    ];

    const getServiceStatus = (key) => {
        if (!healthData) return { label: 'Inconnu', color: 'bg-slate-500/20 text-slate-400', load: '0%' };
        // Check components specifically if available in actuator response
        const details = healthData.components?.[key] || healthData.status;
        const status = typeof details === 'string' ? details : details?.status;

        if (status === 'UP') return { label: 'Optimal', color: 'bg-emerald-400/10 text-emerald-400', load: '10%' };
        if (status === 'DOWN') return { label: 'Hors-ligne', color: 'bg-red-400/10 text-red-400', load: '0%' };
        return { label: 'Initialisation', color: 'bg-amber-400/10 text-amber-400', load: '5%' };
    };

    const stats = [
        { label: 'Utilisateurs Actifs', value: healthData ? '1' : '...', icon: Users, color: 'text-indigo-400', bg: 'bg-indigo-400/10' },
        { label: 'Santé Système', value: healthData?.status === 'UP' ? '100%' : 'Dégradé', icon: Activity, color: 'text-emerald-400', bg: 'bg-emerald-400/10' },
        { label: 'Latency (Avg)', value: '18ms', icon: Zap, color: 'text-amber-400', bg: 'bg-amber-400/10' },
        { label: 'Total Services', value: healthData ? `${services.length}/${services.length}` : '...', icon: Server, color: 'text-accent', bg: 'bg-accent/10' },
    ];

    return (
        <div className="animate-slide-up pb-10 px-4 md:px-0">
            <header className="mb-14 mt-12 flex items-center justify-between">
                <div>
                    <h1 className="display-title mb-2 text-4xl block">Tableau de Bord</h1>
                    <p className="text-text-muted font-medium">Monitoring global de l'infrastructure microservices en temps réel.</p>
                </div>
                {loading && !healthData && <Loader2 className="animate-spin text-accent" size={24} />}
            </header>

            {error && (
                <div className="mb-8 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm font-medium flex items-center gap-3">
                    <Activity size={18} />
                    {error}
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                {stats.map((stat, i) => (
                    <div key={i} className="card-premium flex items-center gap-6 !p-8 animate-slide-up" style={{ animationDelay: `${i * 100}ms` }}>
                        <div className={`p-4 rounded-2xl ${stat.bg} shadow-inner`}>
                            <stat.icon size={28} className={stat.color} />
                        </div>
                        <div>
                            <p className="text-[10px] font-black uppercase text-text-muted tracking-[0.2em] mb-1.5">{stat.label}</p>
                            <h3 className="text-3xl font-black text-white tracking-tight">{stat.value}</h3>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                {/* Microservices Health Card */}
                <div className="card-premium !p-10">
                    <div className="flex items-center justify-between mb-10">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-accent/10 rounded-xl text-accent">
                                <Cpu size={22} />
                            </div>
                            <h2 className="text-xl font-black text-white">État des Microservices</h2>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                            <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">Live Now</span>
                        </div>
                    </div>

                    <div className="space-y-5">
                        {services.map((srv, i) => {
                            const status = getServiceStatus(srv.id);
                            return (
                                <div key={i} className="group p-5 rounded-2xl bg-white/[0.02] border border-white/[0.03] transition-all hover:bg-white/[0.04] hover:border-white/10">
                                    <div className="flex items-center justify-between mb-3">
                                        <span className="font-bold text-slate-200 group-hover:text-white transition-colors">{srv.name}</span>
                                        <span className={`text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full ${status.color}`}>
                                            {status.label}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-6">
                                        <div className="flex-grow h-1.5 bg-white/5 rounded-full overflow-hidden">
                                            <div className={`h-full ${srv.color} transition-all duration-1000 group-hover:brightness-125 shadow-[0_0_10px_rgba(0,0,0,0.5)]`} style={{ width: status.load }} />
                                        </div>
                                        <span className="text-[10px] font-black text-text-muted w-8">{status.load}</span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Security Status Card */}
                <div className="card-premium !p-12 flex flex-col items-center justify-center text-center relative overflow-hidden">
                    <Globe className="absolute -top-10 -right-10 text-white/[0.02] animate-spin-slow" size={240} />

                    <div className="relative z-10 w-full">
                        <div className="w-20 h-20 bg-accent/20 rounded-full flex items-center justify-center mb-8 mx-auto shadow-[0_0_40px_rgba(167,139,250,0.2)]">
                            <ShieldCheck size={36} className="text-accent" />
                        </div>
                        <h2 className="text-3xl font-black text-white mb-4 tracking-tight">Accès Ouvert</h2>
                        <p className="text-text-muted font-medium leading-relaxed max-w-sm mx-auto mb-10 text-sm">
                            Infrastructure optimisée pour une collaboration libre et performante. Tous les services académiques sont accessibles sans barrière d'authentification.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <button className="px-8 py-4 rounded-xl bg-accent text-white font-bold flex items-center justify-center gap-2 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-accent/20">
                                <ShieldCheck size={18} />
                                <span>Rapport InfoSec</span>
                            </button>
                            <button className="px-8 py-4 rounded-xl bg-white/5 text-white font-bold border border-white/10 hover:bg-white/10 transition-all flex items-center justify-center gap-2">
                                <span>Accès Logs</span>
                                <ArrowUpRight size={18} className="opacity-40" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DashboardView;
