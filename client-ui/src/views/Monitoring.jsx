import React from 'react';
import { ExternalLink, Activity, BarChart3, LineChart, ShieldCheck } from 'lucide-react';

const Monitoring = () => {
    const tools = [
        {
            name: 'Grafana Dashboard',
            desc: 'Visualisation temps réel des métriques microservices.',
            url: 'http://localhost:3000',
            icon: LineChart,
            color: 'text-orange-400',
            bg: 'bg-orange-400/10'
        },
        {
            name: 'Prometheus',
            desc: 'Base de données de séries temporelles pour les métriques.',
            url: 'http://localhost:9091',
            icon: BarChart3,
            color: 'text-red-400',
            bg: 'bg-red-400/10'
        },
        {
            name: 'Eureka Server',
            desc: 'Registre de services et état de découverte.',
            url: 'http://localhost:8761',
            icon: Activity,
            color: 'text-green-400',
            bg: 'bg-green-400/10'
        },
        {
            name: 'Gateway Actuator',
            desc: 'Points de terminaison opérationnels du Gateway.',
            url: 'http://localhost:9090/actuator',
            icon: ShieldCheck,
            color: 'text-blue-400',
            bg: 'bg-blue-400/10'
        }
    ];

    return (
        <div className="fade-in">
            <h1 className="section-title">Monitoring & Observabilité</h1>

            <div className="card glass mb-8 border-orange-500/20">
                <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 bg-orange-500/20 rounded-2xl text-orange-500">
                        <Activity size={32} />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold">État du Système</h2>
                        <p className="text-slate-400">Suivez la performance et la santé de votre architecture en temps réel.</p>
                    </div>
                </div>
            </div>

            <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(400px, 1fr))', gap: '1.5rem' }}>
                {tools.map((tool, i) => (
                    <div key={i} className="card glass flex flex-col justify-between gap-6 hover:border-indigo-500/50">
                        <div className="flex gap-4">
                            <div className={`p-4 rounded-2xl ${tool.bg} ${tool.color}`}>
                                <tool.icon size={28} />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold mb-1">{tool.name}</h3>
                                <p className="text-sm text-slate-400 leading-relaxed">{tool.desc}</p>
                            </div>
                        </div>

                        <a
                            href={tool.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-ghost flex items-center justify-center gap-2 group hover:bg-white/10 transition-all py-3"
                        >
                            Ouvrir l'outil <ExternalLink size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        </a>
                    </div>
                ))}
            </div>

            <div className="mt-12 p-8 rounded-3xl bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-white/5">
                <h3 className="font-bold mb-2">Note sur la sécurité</h3>
                <p className="text-sm text-slate-400">
                    L'accès direct aux outils de monitoring (ports 3000, 9091) est généralement restreint aux réseaux internes
                    ou via des tunnels sécurisés dans un environnement de production.
                </p>
            </div>
        </div>
    );
};

export default Monitoring;
