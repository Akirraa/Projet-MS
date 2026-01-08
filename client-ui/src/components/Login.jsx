import React, { useState } from 'react';
import { LogIn, UserPlus, ShieldCheck, Mail, Lock, User } from 'lucide-react';
import api from '../api';

const Login = ({ onLoginSuccess }) => {
    const [isRegister, setIsRegister] = useState(false);
    const [formData, setFormData] = useState({
        username: '',
        password: '',
        name: '',
        email: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            if (isRegister) {
                await api.post('/auth/register', {
                    name: formData.username, // Using username as name for simplicity in this schema
                    email: formData.email,
                    password: formData.password
                });
                setIsRegister(false);
                setError('Compte créé ! Connectez-vous.');
            } else {
                const response = await api.post('/auth/token', {
                    username: formData.username,
                    password: formData.password
                });
                const token = response.data;
                localStorage.setItem('token', token);
                onLoginSuccess();
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Une erreur est survenue');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex items-center justify-between min-h-screen px-4" style={{ background: 'var(--bg-dark)' }}>
            <div className="card glass w-full max-w-md mx-auto fade-in">
                <div className="flex flex-col items-center mb-8">
                    <div className="p-3 bg-indigo-500 rounded-2xl mb-4 group:hover:rotate-12 transition-transform">
                        <ShieldCheck size={40} className="text-white" />
                    </div>
                    <h1 className="text-3xl font-bold">{isRegister ? 'Rejoindre EduConnect' : 'Espace Membre'}</h1>
                    <p className="text-slate-400 mt-2">Accès sécurisé via Gateway (9090)</p>
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <div className="relative">
                        <User className="absolute left-3 top-3 text-slate-400" size={20} />
                        <input
                            type="text"
                            placeholder="Nom d'utilisateur"
                            style={{ paddingLeft: '45px' }}
                            value={formData.username}
                            onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                            required
                        />
                    </div>

                    {isRegister && (
                        <div className="relative">
                            <Mail className="absolute left-3 top-3 text-slate-400" size={20} />
                            <input
                                type="email"
                                placeholder="Email"
                                style={{ paddingLeft: '45px' }}
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                required
                            />
                        </div>
                    )}

                    <div className="relative">
                        <Lock className="absolute left-3 top-3 text-slate-400" size={20} />
                        <input
                            type="password"
                            placeholder="Mot de passe"
                            style={{ paddingLeft: '45px' }}
                            value={formData.password}
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            required
                        />
                    </div>

                    {error && <div className={`p-3 rounded-lg text-sm ${error.includes('créé') ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'}`}>{error}</div>}

                    <button type="submit" disabled={loading} className="btn-primary py-3 flex items-center justify-center gap-2 mt-2">
                        {loading ? 'Chargement...' : (isRegister ? <><UserPlus size={20} /> S'inscrire</> : <><LogIn size={20} /> Se connecter</>)}
                    </button>

                    <p className="text-center text-slate-400 text-sm mt-4">
                        {isRegister ? 'Déjà un compte ?' : "Pas encore de compte ?"}
                        <button
                            type="button"
                            onClick={() => setIsRegister(!isRegister)}
                            className="text-indigo-400 font-bold ml-1 bg-transparent p-0 hover:underline"
                            style={{ border: 'none' }}
                        >
                            {isRegister ? 'Se connecter' : "S'inscrire"}
                        </button>
                    </p>
                </form>
            </div>
        </div>
    );
};

export default Login;
