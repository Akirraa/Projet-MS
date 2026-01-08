import React from 'react';
import { Activity, Database, Server, Cpu } from 'lucide-react';

const Dashboard = () => {
    const stats = [
        { label: 'Gateway Status', value: 'Active', icon: Server, color: 'text-green-400', bg: 'bg-green-400/10' },
        { label: 'Config Server', value: 'Synced', icon: Database, color: 'text-blue-400', bg: 'bg-blue-400/10' },
        { label: 'Active Services', value: '6/6', icon: Cpu, color: 'text-purple-400', bg: 'bg-purple-400/10' },
        { label: 'System Load', value: 'Normal', icon: Activity, color: 'text-orange-400', bg: 'bg-orange-400/10' },
    ];

    return (
        <div className="fade-in">
            <h1 className="section-title">Microservices Dashboard</h1>

            <div className="flex gap-6 mb-8">
                {stats.map((stat, i) => (
                    <div key={i} className="card glass flex flex-col gap-4 flex-1">
                        <div className={`p-3 rounded-xl w-fit ${stat.bg} ${stat.color}`}>
                            <stat.icon size={24} />
                        </div>
                        <div>
                            <p className="text-slate-400 text-sm font-medium">{stat.label}</p>
                            <h3 className="text-2xl font-bold mt-1">{stat.value}</h3>
                        </div>
                    </div>
                ))}
            </div>

            <div className="card glass">
                <h2 className="text-xl font-bold mb-4">Architecture Overview</h2>
                <p className="text-slate-400 leading-relaxed mb-6">
                    Systeme d'information académique basé sur une architecture microservices avec
                    <strong> Spring Cloud</strong>. Toutes les requêtes sont authentifiées via JWT
                    au niveau du <strong>Gateway</strong>. Les configurations sont centralisées et
                    le monitoring est assuré par Prometheus/Grafana.
                </p>
                <div className="flex gap-4">
                    <div className="p-4 bg-indigo-500/5 border border-indigo-500/10 rounded-xl flex-1">
                        <h4 className="font-bold mb-2">Resilience</h4>
                        <p className="text-sm text-slate-400">Circuit Breakers & Retries activés avec Resilience4j.</p>
                    </div>
                    <div className="p-4 bg-purple-500/5 border border-purple-500/10 rounded-xl flex-1">
                        <h4 className="font-bold mb-2">Haute Disponibilité</h4>
                        <p className="text-sm text-slate-400">Instance de services répliquées avec Health Checks Docker.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
