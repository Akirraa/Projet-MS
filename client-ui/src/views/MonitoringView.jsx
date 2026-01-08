import React from 'react';
import { ExternalLink, LineChart, BarChart3, Database, Workflow, ShieldAlert, ArrowRight } from 'lucide-react';

const MonitoringView = () => {
    const tools = [
        {
            name: 'Grafana Dashboard',
            desc: 'Visualisation haute-performance des métriques Prometheus.',
            url: 'http://localhost:3000',
            icon: LineChart,
            color: 'from-orange-500 to-red-600',
            glow: 'shadow-orange-500/20',
            status: 'Operationnel'
        },
        {
            name: 'Prometheus Core',
            desc: 'Collecte et agrégation des métriques Actuator.',
            url: 'http://localhost:9091',
            icon: BarChart3,
            color: 'from-blue-500 to-indigo-600',
            glow: 'shadow-blue-500/20',
            status: 'Actif'
        },
        {
            name: 'Eureka Discovery',
            desc: 'Registre dynamique et état de santé des instances.',
            url: 'http://localhost:8761',
            icon: Workflow,
            color: 'from-accent to-purple-700',
            glow: 'shadow-accent/20',
            status: 'Discovery Up'
        },
        {
            name: 'RabbitMQ Console',
            desc: 'Supervision des files d\'attente et messages AMQP.',
            url: 'http://localhost:15672',
            icon: Database,
            color: 'from-rose-500 to-pink-600',
            glow: 'shadow-rose-500/20',
            status: 'Connecté'
        }
    ];

    return (
        <div className="animate-slide-up space-y-12 pb-20">
            <header className="mb-14 mt-12">
                <h1 className="display-title mb-2 text-4xl block">Observabilité</h1>
                <p className="text-text-muted font-medium">Contrôle direct de l'infrastructure et des flux de données.</p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {tools.map((tool, i) => (
                    <a
                        key={i}
                        href={tool.url}
                        target="_blank"
                        rel="noreferrer"
                        className="card-premium group !p-10 text-left relative overflow-hidden transition-all duration-500"
                        style={{ textDecoration: 'none' }}
                    >
                        {/* Interactive Background Gradient */}
                        <div className={`absolute -top-24 -right-24 w-48 h-48 bg-gradient-to-br ${tool.color} opacity-0 group-hover:opacity-10 blur-3xl transition-opacity duration-700`} />

                        <div className="flex justify-between items-start mb-12">
                            <div className={`p-5 rounded-2xl bg-gradient-to-br ${tool.color} shadow-2xl ${tool.glow} transform group-hover:scale-110 group-hover:-rotate-3 transition-all duration-500`}>
                                <tool.icon size={32} className="text-white" />
                            </div>
                            <div className="flex items-center gap-2.5 px-4 py-2 bg-white/[0.03] rounded-full border border-white/[0.05] shadow-inner">
                                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                                <span className="text-[9px] font-black uppercase text-white tracking-widest leading-none">{tool.status}</span>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <h3 className="text-2xl font-black text-white flex items-center gap-3 tracking-tight group-hover:text-accent transition-colors">
                                {tool.name}
                                <ExternalLink size={18} className="text-text-muted opacity-40 group-hover:opacity-100 transition-opacity" />
                            </h3>
                            <p className="text-text-muted font-medium leading-relaxed text-sm">
                                {tool.desc}
                            </p>
                        </div>

                        <div className="mt-12 pt-8 border-t border-white/[0.03] flex items-center justify-between">
                            <span className="text-[10px] font-black text-accent uppercase tracking-widest group-hover:translate-x-1 transition-transform inline-block">Tableau Externe</span>
                            <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-text-muted group-hover:bg-accent group-hover:text-white group-hover:scale-110 transition-all shadow-xl">
                                <ArrowRight size={20} className="group-hover:translate-x-0.5 transition-transform" />
                            </div>
                        </div>
                    </a>
                ))}
            </div>

            {/* Critical Log Feed Banner */}
            <div className="card-premium !bg-emerald-500/[0.02] !border-emerald-500/10 flex flex-col md:flex-row items-center justify-between !p-8 gap-6">
                <div className="flex items-center gap-6">
                    <div className="p-4 bg-emerald-500/10 rounded-xl text-emerald-400 border border-emerald-500/20 shadow-lg shadow-emerald-500/10">
                        <ShieldAlert size={28} />
                    </div>
                    <div>
                        <h4 className="text-lg font-black text-white tracking-tight">Intégrité des Services</h4>
                        <p className="text-sm text-text-muted font-medium">8/8 services opérationnels. Prochaine synchronisation dans 4s.</p>
                    </div>
                </div>
                <div className="flex gap-4 w-full md:w-auto">
                    <button className="flex-1 md:flex-none px-6 py-3 rounded-lg border border-white/5 text-text-muted text-xs font-black uppercase tracking-widest hover:bg-white/5 transition-all">
                        Eureka Map
                    </button>
                    <button className="flex-1 md:flex-none px-6 py-3 rounded-lg border border-accent/20 text-accent text-xs font-black uppercase tracking-widest hover:bg-accent/10 transition-all">
                        Live Stream
                    </button>
                </div>
            </div>
        </div>
    );
};

export default MonitoringView;
