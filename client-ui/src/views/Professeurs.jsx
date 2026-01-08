import React, { useState, useEffect } from 'react';
import { Users, Mail, BookOpen, RefreshCw } from 'lucide-react';
import api from '../api';

const Professeurs = () => {
    const [profs, setProfs] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchProfs = async () => {
        setLoading(true);
        try {
            const res = await api.get('/gestionprof/professeurs');
            setProfs(res.data._embedded ? res.data._embedded.professeurs : []);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProfs();
    }, []);

    return (
        <div className="fade-in">
            <div className="flex justify-between items-center mb-6">
                <h1 className="section-title mb-0">Corps Enseignant</h1>
                <button onClick={fetchProfs} className="btn-ghost p-2">
                    <RefreshCw size={20} className={loading ? 'animate-spin' : ''} />
                </button>
            </div>

            {loading ? (
                <div className="flex justify-center p-20"><RefreshCw className="animate-spin text-indigo-500" size={40} /></div>
            ) : (
                <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
                    {profs.map((p, i) => (
                        <div key={i} className="card glass flex flex-col gap-4">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-2xl bg-purple-500/20 flex items-center justify-center text-purple-400 font-bold text-lg">
                                    {p.nom[0]}
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg">{p.nom} {p.prenom}</h3>
                                    <p className="text-purple-400 text-sm font-medium">{p.matiere}</p>
                                </div>
                            </div>

                            <div className="flex flex-col gap-2 mt-2">
                                <div className="flex items-center gap-3 text-sm text-slate-400">
                                    <Mail size={16} /> {p.email}
                                </div>
                                <div className="flex items-center gap-3 text-sm text-slate-400">
                                    <BookOpen size={16} /> Expert en {p.matiere}
                                </div>
                            </div>

                            <div className="mt-4 pt-4 border-t border-white/5 flex justify-between items-center">
                                <span className="text-xs text-slate-500">ID Prof: {p.id}</span>
                                <span className="px-2 py-1 bg-green-500/10 text-green-500 rounded-md text-xs font-bold">Actif</span>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Professeurs;
