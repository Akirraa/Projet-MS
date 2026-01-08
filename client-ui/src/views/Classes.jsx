import React, { useState, useEffect } from 'react';
import { BookOpen, MapPin, Users, Plus, Trash2, RefreshCw } from 'lucide-react';
import api from '../api';

const Classes = () => {
    const [classes, setClasses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [newClassName, setNewClassName] = useState('');

    const fetchClasses = async () => {
        setLoading(true);
        try {
            const res = await api.get('/gestion-classes/classes');
            setClasses(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchClasses();
    }, []);

    const handleCreateClass = async (e) => {
        e.preventDefault();
        try {
            await api.post('/gestion-classes/classes', { nom: newClassName, etudiantIds: [], matieres: [] });
            setNewClassName('');
            setShowForm(false);
            fetchClasses();
        } catch (err) {
            alert("Erreur");
        }
    };

    return (
        <div className="fade-in">
            <div className="flex justify-between items-center mb-6">
                <h1 className="section-title mb-0">Gestion Académique</h1>
                <div className="flex gap-3">
                    <button onClick={fetchClasses} className="btn-ghost p-2">
                        <RefreshCw size={20} className={loading ? 'animate-spin' : ''} />
                    </button>
                    <button onClick={() => setShowForm(!showForm)} className="btn-primary flex items-center gap-2">
                        <Plus size={20} /> Nouvelle Classe
                    </button>
                </div>
            </div>

            {showForm && (
                <div className="card glass mb-8 animate-in">
                    <h3 className="font-bold mb-4">Créer une Classe</h3>
                    <form onSubmit={handleCreateClass} className="flex gap-4">
                        <input
                            value={newClassName}
                            onChange={e => setNewClassName(e.target.value)}
                            placeholder="Ex: Mastère 1 Big Data"
                            required
                        />
                        <button type="submit" className="btn-primary">Créer</button>
                    </form>
                </div>
            )}

            {loading ? (
                <div className="flex justify-center p-20"><RefreshCw className="animate-spin text-indigo-500" size={40} /></div>
            ) : (
                <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '1.5rem' }}>
                    {classes.map((c, i) => (
                        <div key={i} className="card glass flex flex-col gap-5">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h3 className="text-xl font-bold text-white">{c.nom}</h3>
                                    <p className="text-xs text-slate-500 mt-1 uppercase tracking-wider">Promotion 2026</p>
                                </div>
                                <div className="p-2 bg-indigo-500/10 rounded-lg text-indigo-400">
                                    <BookOpen size={20} />
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="flex-1 p-3 bg-white/5 rounded-xl border border-white/5">
                                    <div className="flex items-center gap-2 text-slate-400 text-xs mb-1">
                                        <Users size={12} /> Etudiants
                                    </div>
                                    <div className="text-lg font-bold">{c.etudiantIds?.length || 0}</div>
                                </div>
                                <div className="flex-1 p-3 bg-white/5 rounded-xl border border-white/5">
                                    <div className="flex items-center gap-2 text-slate-400 text-xs mb-1">
                                        <BookOpen size={12} /> Matières
                                    </div>
                                    <div className="text-lg font-bold">{c.matieres?.length || 0}</div>
                                </div>
                            </div>

                            <div className="flex flex-col gap-2">
                                <p className="text-xs font-bold text-slate-500 uppercase">Matières actives</p>
                                {c.matieres && c.matieres.length > 0 ? (
                                    <div className="flex flex-wrap gap-2">
                                        {c.matieres.map((m, idx) => (
                                            <span key={idx} className="px-2 py-1 bg-indigo-500/10 text-indigo-400 rounded text-[10px] font-bold">
                                                {m.nomMatiere}
                                            </span>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="text-xs text-slate-600 italic">Aucune matière affectée</p>
                                )}
                            </div>

                            <button className="btn-ghost text-xs w-full py-2 hover:bg-indigo-500 hover:text-white transition-all">
                                Gérer les inscriptions
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Classes;
