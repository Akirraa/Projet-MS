import React, { useState, useEffect } from 'react';
import { Users, GraduationCap, BookOpen, Plus, Trash2, Search, Loader2, Filter, X, ShieldCheck, Pencil, Activity } from 'lucide-react';
import api from '../api';

const AcademyView = () => {
    const [subTab, setSubTab] = useState('students');
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [showForm, setShowForm] = useState(false);
    const [editMode, setEditMode] = useState(false);
    const [currentId, setCurrentId] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [newItem, setNewItem] = useState({
        nom: '', prenom: '', email: '', matiere: '', dateNaissance: '',
        telephone: '', departement: '', specialite: '', disponible: true,
        nbSurveillances: 0, password: '', idEtudiant: null, id: null,
        etudiantIds: [], matieres: []
    });

    const getEndpoints = (tab, id = null) => {
        let base = '';
        if (tab === 'students') base = '/gestionetudiants/etudiants';
        else if (tab === 'profs') base = '/gestionprof/professeurs';
        else if (tab === 'surveillants') base = '/gestionsurveillants/surveillants';
        else base = '/gestionclasses/classes';

        return id ? `${base}/${id}` : base;
    };

    const extractId = (item) => {
        // Priority 1: HATEOAS self link (most reliable for Data REST)
        if (item._links?.self?.href) {
            try {
                const href = item._links.self.href;
                const url = href.split('{')[0]; // Remove template params
                const parts = url.split('/').filter(p => p && p.trim() !== ''); // Remove empty segments
                const lastPart = parts[parts.length - 1];
                if (lastPart) return lastPart;
            } catch (e) { /* ignore */ }
        }
        // Priority 2: Explicit IDs
        if (item.idEtudiant) return item.idEtudiant;
        if (item.id) return item.id;

        return null;
    };

    const fetchData = async () => {
        setLoading(true);
        try {
            const res = await api.get(getEndpoints(subTab));
            let rawData = [];
            if (Array.isArray(res.data)) {
                rawData = res.data;
            } else if (res.data?._embedded) {
                rawData = res.data._embedded.etudiants ||
                    res.data._embedded.professeurs ||
                    res.data._embedded.surveillants ||
                    res.data._embedded.classes || [];
            }
            // Enforce ID presence for all items
            const processedData = rawData.map(item => {
                const id = extractId(item);
                return { ...item, id };
            });
            setData(processedData);
        } catch (err) {
            console.error("Fetch error:", err);
            setData([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchData(); }, [subTab]);

    const handleSave = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const payload = { ...newItem };

            // Sanitize payload
            const idToUse = currentId || extractId(payload);

            // Remove technical fields
            delete payload.id;
            delete payload._links;
            delete payload._embedded;

            // For students, the ID field in DB is idEtudiant, but usually ignored on create/update if auto-generated
            // We keep specific business fields but verify dates
            if (payload.dateNaissance) {
                // Ensure YYYY-MM-DD format
                payload.dateNaissance = payload.dateNaissance.split('T')[0];
            }

            if (editMode && idToUse) {
                if (subTab === 'classes') {
                    // Update classes (PUT)
                    await api.put(getEndpoints(subTab, idToUse), payload);
                } else {
                    // Update others (PATCH)
                    await api.patch(getEndpoints(subTab, idToUse), payload);
                }
            } else {
                // Create
                await api.post(getEndpoints(subTab), payload);
            }

            fetchData();
            setShowForm(false);
            resetForm();
        } catch (err) {
            console.error("Save error:", err);
            alert("Erreur lors de la sauvegarde: " + (err.response?.data?.message || err.message));
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (item) => {
        // ALWAYS derive URL from ID + Gateway Prefix
        // detailed HATEOAS links often point to internal docker container IPs/hostnames
        const id = extractId(item);
        if (!id || !window.confirm("Confirmer la suppression ?")) return;

        const url = getEndpoints(subTab, id);

        setLoading(true);
        try {
            await api.delete(url);
            fetchData();
        } catch (err) {
            console.error("Delete error:", err);
            alert("Erreur lors de la suppression: " + (err.response?.data?.message || err.message));
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = (item) => {
        setNewItem({ ...item });
        const id = item.id || extractId(item);
        setCurrentId(id);
        setEditMode(true);
        setShowForm(true);
    };

    const resetForm = () => {
        setNewItem({
            nom: '', prenom: '', email: '', matiere: '', dateNaissance: '',
            telephone: '', departement: '', specialite: '', disponible: true,
            nbSurveillances: 0, password: '', idEtudiant: null, id: null,
            etudiantIds: [], matieres: []
        });
        setEditMode(false);
        setCurrentId(null);
    };

    const [details, setDetails] = useState(null);
    const [showDetails, setShowDetails] = useState(false);

    const fetchDetails = async (id) => {
        setLoading(true);
        try {
            const res = await api.get(`/gestionclasses/classes/${id}/details`);
            setDetails(res.data);
            setShowDetails(true);
        } catch (err) {
            console.error("Fetch details error:", err);
        } finally {
            setLoading(false);
        }
    };

    const filteredData = data.filter(item =>
        (item.nom || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        (item.prenom || '').toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="animate-slide-up space-y-8 pb-20">
            {/* Header / Workspace Switcher */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pt-10">
                <div className="max-w-xl">
                    <h1 className="display-title mb-2 text-4xl block">Espace Académique</h1>
                    <p className="text-text-muted font-medium">Gestion intelligente des effectifs et des structures.</p>
                </div>

                <div className="flex bg-white/[0.03] p-1 rounded-xl backdrop-blur-xl border border-white/[0.05]">
                    {[
                        { id: 'students', label: 'Étudiants', icon: GraduationCap },
                        { id: 'profs', label: 'Professeurs', icon: Users },
                        { id: 'surveillants', label: 'Surveillants', icon: ShieldCheck },
                        { id: 'classes', label: 'Classes', icon: BookOpen },
                        { id: 'monitoring', label: 'Monitoring', icon: Activity },
                    ].map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => {
                                if (tab.id === 'monitoring') {
                                    window.open('http://localhost:3000', '_blank');
                                } else {
                                    setSubTab(tab.id);
                                    resetForm();
                                }
                            }}
                            className={`flex items-center gap-2.5 px-6 py-3 rounded-lg font-bold text-sm transition-all duration-300 ${subTab === tab.id ? 'bg-accent text-white shadow-lg shadow-accent/20' : 'text-text-muted hover:text-white'
                                }`}
                        >
                            <tab.icon size={18} />
                            <span>{tab.label}</span>
                        </button>
                    ))}
                </div>
            </div>

            {/* High-Performance Action Bar */}
            <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-4">
                <div className="relative group flex-grow">
                    <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-text-muted group-focus-within:text-accent transition-colors" size={20} />
                    <input
                        placeholder={`Filtrer par nom ou prénom...`}
                        className="input-field pl-16 h-16 text-lg bg-white/[0.02]"
                        value={searchTerm}
                        onChange={e => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="flex gap-4">
                    <button className="p-5 glass rounded-xl text-text-muted hover:text-white transition-all hover:bg-white/10 border-white/5">
                        <Filter size={24} />
                    </button>
                    <button
                        onClick={() => { resetForm(); setShowForm(true); }}
                        className="btn-modern h-16 px-10 rounded-xl"
                    >
                        <Plus size={24} />
                        <span className="text-base">Nouveau Dossier</span>
                    </button>
                </div>
            </div>

            {/* Premium Dynamic Data Grid */}
            <div className="card-premium !p-8 min-h-[500px]">
                {loading ? (
                    <div className="flex flex-col items-center justify-center py-40 gap-4">
                        <Loader2 className="animate-spin text-accent" size={40} />
                        <p className="text-[10px] font-black uppercase text-accent tracking-[0.3em] animate-pulse">Chargement Cloud Core...</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="premium-table">
                            <thead>
                                <tr className="border-b border-white/[0.02]">
                                    <th className="pb-6 text-left">Détails Profil</th>
                                    <th className="pb-6 text-left">Classification</th>
                                    <th className="pb-6 text-left">Système ID</th>
                                    <th className="pb-6 text-right">Contrôle</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredData.map((item, idx) => (
                                    <tr key={idx} className="group transition-all">
                                        <td className="py-6">
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center font-black text-accent text-lg">
                                                    {(item.nom || item.name || '?')[0].toUpperCase()}
                                                </div>
                                                <div>
                                                    <div className="font-bold text-white text-lg group-hover:text-accent transition-colors">{item.nom} {item.prenom}</div>
                                                    <div className="text-xs text-text-muted font-medium">{item.email || 'Pas de contact'}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="py-6">
                                            <span className="px-3.5 py-1.5 bg-white/[0.03] text-text-muted border border-white/[0.05] rounded-full text-[9px] font-black uppercase tracking-wider group-hover:text-white group-hover:border-white/20 transition-all">
                                                {subTab === 'profs' ? (item.matiere || 'Spécialiste') :
                                                    subTab === 'surveillants' ? (item.specialite || 'Surveillant') :
                                                        subTab === 'students' ? 'Étudiant Actif' : 'Classe / Promo'}
                                            </span>
                                        </td>
                                        <td className="py-6">
                                            <code className="text-xs text-white/20 font-mono group-hover:text-white/40 transition-colors">
                                                {subTab === 'students' ? `ST-${item.idEtudiant?.toString().padStart(4, '0')}` : `ID-${item.id?.toString().padStart(4, '0') || idx}`}
                                            </code>
                                        </td>
                                        <td className="py-6 text-right">
                                            <div className="flex justify-end gap-2">
                                                {subTab === 'classes' && (
                                                    <button
                                                        onClick={() => fetchDetails(item.id)}
                                                        className="p-3 text-accent hover:bg-accent/20 rounded-xl transition-all border border-accent/30"
                                                        title="Détails de la Classe"
                                                    >
                                                        <Search size={18} />
                                                    </button>
                                                )}
                                                <button
                                                    onClick={() => handleEdit(item)}
                                                    className="p-3 text-white/40 hover:text-white hover:bg-white/10 rounded-xl transition-all"
                                                    title="Modifier"
                                                >
                                                    <Pencil size={18} />
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(item)}
                                                    className="p-3 text-red-400/40 hover:text-red-400 hover:bg-red-400/10 rounded-xl transition-all"
                                                    title="Supprimer"
                                                >
                                                    <Trash2 size={18} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                                {filteredData.length === 0 && (
                                    <tr>
                                        <td colSpan="4" className="py-24 text-center">
                                            <p className="text-text-muted font-bold text-lg italic opacity-40">Aucune donnée synchronisée pour cette vue.</p>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* Sub-Participant Details View */}
            {showDetails && details && (
                <div className="fixed inset-0 z-[250] flex items-center justify-center p-6">
                    <div className="absolute inset-0 bg-bg/95 backdrop-blur-2xl" onClick={() => setShowDetails(false)} />
                    <div className="w-full max-w-4xl glass max-h-[85vh] overflow-hidden rounded-3xl relative animate-slide-up flex flex-col border border-white/10">
                        <div className="p-8 border-b border-white/5 flex justify-between items-center bg-white/[0.02]">
                            <div>
                                <h2 className="text-3xl font-black text-white">{details.nom}</h2>
                                <p className="text-accent uppercase text-[10px] font-black tracking-widest mt-1">Structure de la Classe & Participants</p>
                            </div>
                            <button onClick={() => setShowDetails(false)} className="p-3 hover:bg-white/5 rounded-xl text-text-muted transition-all">
                                <X size={24} />
                            </button>
                        </div>

                        <div className="p-8 overflow-y-auto custom-scrollbar flex-grow">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                {details.subjects.map((s, i) => (
                                    <div key={i} className="card-premium !p-6 space-y-6 border-white/5 bg-white/[0.01]">
                                        <div className="flex justify-between items-start">
                                            <h3 className="text-xl font-bold text-white pr-4">{s.nomMatiere}</h3>
                                            <span className="px-3 py-1 bg-accent/10 text-accent rounded-full text-[9px] font-black uppercase tracking-tighter">Matière Active</span>
                                        </div>

                                        <div className="space-y-4">
                                            <div className="space-y-2">
                                                <label className="text-[10px] uppercase font-black text-text-muted tracking-widest">Enseignant</label>
                                                <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center font-bold text-white/40">
                                                        {s.professeur?.nom?.[0] || 'P'}
                                                    </div>
                                                    <div>
                                                        <div className="font-bold text-white">{s.professeur?.nom || 'Innu'} {s.professeur?.prenom || ''}</div>
                                                        <div className="text-[10px] text-text-muted">{s.professeur?.email || 'N/A'}</div>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="space-y-2">
                                                <label className="text-[10px] uppercase font-black text-text-muted tracking-widest">Étudiants de la Classe</label>
                                                <div className="grid grid-cols-1 gap-2">
                                                    {s.etudiants.map((e, j) => (
                                                        <div key={j} className="flex items-center gap-3 p-2 rounded-lg bg-white/5 border border-white/5">
                                                            <div className="w-8 h-8 rounded-md bg-accent/10 flex items-center justify-center text-[10px] font-bold text-accent">
                                                                {e.nom?.[0] || 'E'}
                                                            </div>
                                                            <div className="text-xs font-medium text-white/80">{e.nom} {e.prenom}</div>
                                                        </div>
                                                    ))}
                                                    {s.etudiants.length === 0 && <p className="text-xs text-text-muted italic">Aucun étudiant inscrit.</p>}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                                {details.subjects.length === 0 && (
                                    <div className="col-span-2 py-20 text-center opacity-40 italic">
                                        Aucune matière configurée pour cette classe.
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Smart Side-Drawer Form */}
            {showForm && (
                <div className="fixed inset-0 z-[200] flex justify-end overflow-hidden">
                    <div className="absolute inset-0 bg-bg/80 backdrop-blur-md transition-opacity" onClick={() => setShowForm(false)} />
                    <div className="w-full max-w-[550px] glass h-full relative p-12 shadow-[-40px_0_60px_-15px_rgba(0,0,0,0.5)] border-l border-white/10 animate-slide-up flex flex-col">
                        <button
                            onClick={() => setShowForm(false)}
                            className="absolute top-8 right-8 p-2 rounded-lg hover:bg-white/5 text-text-muted transition-colors"
                        >
                            <X size={24} />
                        </button>

                        <header className="mb-10">
                            <h2 className="display-title !text-4xl block mb-3">{editMode ? 'Modifier' : 'Nouvel Ajout'}</h2>
                            <p className="text-text-muted font-medium">Saisie des informations dans la base de données centrale.</p>
                        </header>

                        <form onSubmit={handleSave} className="flex flex-col gap-5 overflow-y-auto pr-2 custom-scrollbar">
                            <div className="grid grid-cols-2 gap-4">
                                {subTab !== 'classes' ? (
                                    <>
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black uppercase tracking-widest text-accent ml-1">Nom</label>
                                            <input
                                                className="input-field"
                                                value={newItem.nom || ''}
                                                onChange={e => setNewItem({ ...newItem, nom: e.target.value })}
                                                required
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black uppercase tracking-widest text-accent ml-1">Prénom</label>
                                            <input
                                                className="input-field"
                                                value={newItem.prenom || ''}
                                                onChange={e => setNewItem({ ...newItem, prenom: e.target.value })}
                                                required
                                            />
                                        </div>
                                    </>
                                ) : (
                                    <div className="col-span-2 space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-accent ml-1">Nom de la Classe</label>
                                        <input
                                            className="input-field"
                                            value={newItem.nom || ''}
                                            onChange={e => setNewItem({ ...newItem, nom: e.target.value })}
                                            required
                                        />
                                    </div>
                                )}
                            </div>

                            {subTab !== 'classes' && (
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-accent ml-1">Email Officiel</label>
                                    <input
                                        type="email"
                                        className="input-field"
                                        value={newItem.email || ''}
                                        onChange={e => setNewItem({ ...newItem, email: e.target.value })}
                                        required
                                    />
                                </div>
                            )}

                            {subTab !== 'classes' && (
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-accent ml-1">Date de Naissance</label>
                                    <input
                                        type="date"
                                        className="input-field"
                                        value={newItem.dateNaissance ? newItem.dateNaissance.split('T')[0] : ''}
                                        onChange={e => setNewItem({ ...newItem, dateNaissance: e.target.value })}
                                    />
                                </div>
                            )}

                            {subTab === 'students' && !editMode && (
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-accent ml-1">Mot de Passe</label>
                                    <input
                                        type="password"
                                        className="input-field"
                                        value={newItem.password || ''}
                                        onChange={e => setNewItem({ ...newItem, password: e.target.value })}
                                        required={!editMode}
                                    />
                                </div>
                            )}

                            {subTab === 'profs' && (
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-accent ml-1">Matière Enseignée</label>
                                    <input
                                        className="input-field"
                                        value={newItem.matiere || ''}
                                        onChange={e => setNewItem({ ...newItem, matiere: e.target.value })}
                                        required
                                    />
                                </div>
                            )}

                            {subTab === 'surveillants' && (
                                <>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black uppercase tracking-widest text-accent ml-1">Téléphone</label>
                                            <input
                                                className="input-field"
                                                value={newItem.telephone || ''}
                                                onChange={e => setNewItem({ ...newItem, telephone: e.target.value })}
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black uppercase tracking-widest text-accent ml-1">Disponibilité</label>
                                            <select
                                                className="input-field"
                                                value={newItem.disponible ? 'true' : 'false'}
                                                onChange={e => setNewItem({ ...newItem, disponible: e.target.value === 'true' })}
                                            >
                                                <option value="true">Disponible</option>
                                                <option value="false">Occupé</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-accent ml-1">Spécialité</label>
                                        <input
                                            className="input-field"
                                            value={newItem.specialite || ''}
                                            onChange={e => setNewItem({ ...newItem, specialite: e.target.value })}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-accent ml-1">Département</label>
                                        <input
                                            className="input-field"
                                            value={newItem.departement || ''}
                                            onChange={e => setNewItem({ ...newItem, departement: e.target.value })}
                                        />
                                    </div>
                                </>
                            )}

                            {subTab === 'classes' && (
                                <div className="space-y-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-accent ml-1">IDs Étudiants (virgules)</label>
                                        <input
                                            className="input-field"
                                            placeholder="Ex: 1, 2, 3"
                                            value={Array.isArray(newItem.etudiantIds) ? newItem.etudiantIds.join(', ') : ''}
                                            onChange={e => {
                                                const ids = e.target.value.split(',').map(s => s.trim()).filter(s => s);
                                                setNewItem({ ...newItem, etudiantIds: ids });
                                            }}
                                        />
                                    </div>
                                    <div className="space-y-4 pt-4 border-t border-white/5">
                                        <div className="flex justify-between items-center">
                                            <label className="text-[10px] font-black uppercase tracking-widest text-accent">Matières & Profs</label>
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    const matieres = [...(newItem.matieres || []), { nomMatiere: '', profId: '' }];
                                                    setNewItem({ ...newItem, matieres });
                                                }}
                                                className="text-xs font-bold text-accent hover:underline"
                                            >
                                                + Ajouter
                                            </button>
                                        </div>
                                        {(newItem.matieres || []).map((m, i) => (
                                            <div key={i} className="grid grid-cols-2 gap-3 items-end">
                                                <div className="space-y-1">
                                                    <label className="text-[9px] text-text-muted uppercase">Matière</label>
                                                    <input
                                                        className="input-field !h-10 text-sm"
                                                        value={m.nomMatiere || ''}
                                                        onChange={e => {
                                                            const matieres = [...newItem.matieres];
                                                            matieres[i].nomMatiere = e.target.value;
                                                            setNewItem({ ...newItem, matieres });
                                                        }}
                                                    />
                                                </div>
                                                <div className="space-y-1">
                                                    <label className="text-[9px] text-text-muted uppercase">ID Prof</label>
                                                    <div className="flex gap-2">
                                                        <input
                                                            className="input-field !h-10 text-sm"
                                                            value={m.profId || ''}
                                                            onChange={e => {
                                                                const matieres = [...newItem.matieres];
                                                                matieres[i].profId = e.target.value;
                                                                setNewItem({ ...newItem, matieres });
                                                            }}
                                                        />
                                                        <button
                                                            type="button"
                                                            onClick={() => {
                                                                const matieres = newItem.matieres.filter((_, idx) => idx !== i);
                                                                setNewItem({ ...newItem, matieres });
                                                            }}
                                                            className="text-red-400 p-2 hover:bg-red-400/10 rounded-lg transition-all"
                                                        >
                                                            <X size={16} />
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            <div className="mt-8 flex gap-4 pt-10 border-t border-white/5">
                                <button type="button" onClick={() => setShowForm(false)} className="px-8 py-4 rounded-xl bg-white/5 text-white font-bold hover:bg-white/10 transition-all flex-1">
                                    Annuler
                                </button>
                                <button type="submit" disabled={loading} className="btn-modern flex-1">
                                    {loading ? <Loader2 className="animate-spin w-5 h-5" /> : (editMode ? 'Mettre à jour' : 'Synchroniser')}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AcademyView;
