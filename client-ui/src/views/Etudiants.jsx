import React, { useState, useEffect } from 'react';
import { UserPlus, Trash2, Search, RefreshCw, Mail, Calendar } from 'lucide-react';
import api from '../api';

const Etudiants = () => {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [newStudent, setNewStudent] = useState({ nom: '', prenom: '', email: '', dateNaissance: '' });

    const fetchStudents = async () => {
        setLoading(true);
        try {
            const res = await api.get('/gestionetudiants/etudiants');
            setStudents(res.data._embedded ? res.data._embedded.etudiants : []);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStudents();
    }, []);

    const handleAddStudent = async (e) => {
        e.preventDefault();
        try {
            await api.post('/gestionetudiants/etudiants', newStudent);
            setNewStudent({ nom: '', prenom: '', email: '', dateNaissance: '' });
            setShowForm(false);
            fetchStudents();
        } catch (err) {
            alert("Erreur lors de l'ajout");
        }
    };

    return (
        <div className="fade-in">
            <div className="flex justify-between items-center mb-6">
                <h1 className="section-title mb-0">Gestion des Etudiants</h1>
                <div className="flex gap-3">
                    <button onClick={fetchStudents} className="btn-ghost p-2">
                        <RefreshCw size={20} className={loading ? 'animate-spin' : ''} />
                    </button>
                    <button onClick={() => setShowForm(!showForm)} className="btn-primary flex items-center gap-2">
                        <UserPlus size={20} /> Nouveau
                    </button>
                </div>
            </div>

            {showForm && (
                <div className="card glass mb-8 border-indigo-500/30">
                    <h3 className="font-bold mb-4">Inscrire un nouvel étudiant</h3>
                    <form onSubmit={handleAddStudent} className="flex gap-4 items-end">
                        <div className="flex-1">
                            <label className="text-xs text-slate-400 mb-1 block">Nom</label>
                            <input value={newStudent.nom} onChange={e => setNewStudent({ ...newStudent, nom: e.target.value })} placeholder="Nom" required />
                        </div>
                        <div className="flex-1">
                            <label className="text-xs text-slate-400 mb-1 block">Prénom</label>
                            <input value={newStudent.prenom} onChange={e => setNewStudent({ ...newStudent, prenom: e.target.value })} placeholder="Prénom" required />
                        </div>
                        <div className="flex-1">
                            <label className="text-xs text-slate-400 mb-1 block">Email</label>
                            <input type="email" value={newStudent.email} onChange={e => setNewStudent({ ...newStudent, email: e.target.value })} placeholder="Email" required />
                        </div>
                        <button type="submit" className="btn-primary" style={{ padding: '12px 24px' }}>Ajouter</button>
                    </form>
                </div>
            )}

            {loading ? (
                <div className="flex justify-center p-20"><RefreshCw className="animate-spin text-indigo-500" size={40} /></div>
            ) : (
                <div className="card glass p-0 overflow-hidden">
                    <table className="w-full text-left" style={{ borderCollapse: 'collapse' }}>
                        <thead>
                            <tr className="bg-white/5 border-b border-white/5">
                                <th className="p-4 text-slate-400 font-medium">Nom Complet</th>
                                <th className="p-4 text-slate-400 font-medium">Email</th>
                                <th className="p-4 text-slate-400 font-medium">Date de Naissance</th>
                            </tr>
                        </thead>
                        <tbody>
                            {students.map((s, i) => (
                                <tr key={i} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                                    <td className="p-4 font-medium flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-indigo-500/20 flex items-center justify-center text-indigo-400 text-xs">
                                            {s.nom[0]}{s.prenom[0]}
                                        </div>
                                        {s.nom} {s.prenom}
                                    </td>
                                    <td className="p-4 text-slate-400 text-sm">
                                        <div className="flex items-center gap-2"><Mail size={14} /> {s.email}</div>
                                    </td>
                                    <td className="p-4 text-slate-400 text-sm">
                                        <div className="flex items-center gap-2"><Calendar size={14} /> {s.dateNaissance || 'N/A'}</div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default Etudiants;
