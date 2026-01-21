import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, Heart, ChevronLeft } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        const role = email.toLowerCase().includes('giver') ? 'caregiver' : 'seeker';
        login({ email, name: email.split('@')[0], role });
        navigate('/');
    };

    return (
        <main className="v3-auth" style={{ paddingTop: 'var(--nav-h)' }}>
            <div className="ultra-container">
                <div className="auth-card-airbnb reveal">
                    <div className="auth-header t-center">
                        <Heart size={40} color="var(--brand-coral)" fill="var(--brand-coral)" style={{ marginBottom: '1.5rem' }} />
                        <h1 className="t-bold" style={{ fontSize: '2rem' }}>Welcome back</h1>
                        <p className="t-sub" style={{ marginTop: '0.5rem' }}>Login to your Caregiver JA account</p>
                    </div>

                    <form onSubmit={handleSubmit} className="u-flex u-flex-col u-gap-md" style={{ marginTop: '2.5rem' }}>
                        <div className="airbnb-input-wrap">
                            <label>Email Address</label>
                            <input
                                type="email"
                                placeholder="name@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        <div className="airbnb-input-wrap">
                            <label>Password</label>
                            <input
                                type="password"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>

                        <button type="submit" className="u-btn-pill" style={{ padding: '14px', marginTop: '1rem', background: 'var(--brand-coral)' }}>
                            Sign in
                        </button>

                        <div className="u-flex-between" style={{ marginTop: '0.5rem' }}>
                            <Link to="#" className="t-sub t-body-xs" style={{ textDecoration: 'underline' }}>Forgot password?</Link>
                            <Link to="/apply" className="t-main t-bold t-body-xs" style={{ textDecoration: 'underline' }}>Create account</Link>
                        </div>
                    </form>

                    <div className="section-divider" style={{ margin: '2rem 0' }} />

                    <button className="u-btn-outline w-full u-flex u-flex-center u-gap-md" style={{ borderRadius: '8px', padding: '12px', border: '1px solid var(--text-main)' }}>
                        <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/action/google.svg" alt="Google" style={{ width: '18px' }} />
                        Continue with Google
                    </button>
                </div>
            </div>

            <style>{`
                .v3-auth { min-height: 100vh; display: flex; align-items: center; background: var(--bg-page); }
                .auth-card-airbnb { 
                    max-width: 480px; 
                    margin: 0 auto; 
                    background: white; 
                    border-radius: var(--radius-xl); 
                    padding: 3rem 2.5rem; 
                    border: 1px solid var(--border-subtle);
                    box-shadow: var(--shadow-lg);
                }
                
                .airbnb-input-wrap {
                    display: flex;
                    flex-direction: column;
                    border: 1px solid var(--border-main);
                    border-radius: 8px;
                    padding: 8px 12px;
                }
                .airbnb-input-wrap label { font-size: 0.65rem; font-weight: 800; color: var(--text-main); text-transform: uppercase; }
                .airbnb-input-wrap input { border: none; padding: 4px 0; font-size: 1rem; color: var(--text-main); outline: none; }
                
                .section-divider { height: 1px; background: var(--border-subtle); }
                .t-body-xs { font-size: 0.8rem; }
                .t-main { color: var(--text-main); }
                .w-full { width: 100%; }
            `}</style>
        </main>
    );
};

export default Login;
