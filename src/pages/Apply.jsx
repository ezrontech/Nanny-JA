import React, { useState } from 'react';
import { ShieldCheck, ArrowRight, User, Briefcase, Heart, CheckCircle, Smartphone, MapPin, ChevronLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const Apply = () => {
    const [step, setStep] = useState(1);
    const [role, setRole] = useState(null);

    return (
        <main className="v3-join" style={{ paddingTop: 'calc(var(--nav-h) + 3rem)', paddingBottom: '3rem' }}>
            <div className="ultra-container">
                <div className="join-card-airbnb reveal">

                    {step === 1 ? (
                        <div className="t-center max-w-700 m-center">
                            <h1 style={{ fontSize: '2.5rem', fontWeight: 800 }}>Choose your journey</h1>
                            <p className="t-sub" style={{ fontSize: '1.1rem', marginTop: '1rem' }}>
                                Are you seeking care for a loved one, or looking to provide professional care?
                            </p>

                            <div className="u-grid u-grid-2 u-gap-md" style={{ marginTop: '3rem' }}>
                                <div
                                    className={`path-card ${role === 'seeker' ? 'active' : ''}`}
                                    onClick={() => setRole('seeker')}
                                >
                                    <div className="path-icon"><Heart size={32} /></div>
                                    <h3 className="t-bold">I need care</h3>
                                    <p className="t-sub t-body-sm">I am looking for a verified, compassionate professional.</p>
                                </div>

                                <div
                                    className={`path-card ${role === 'caregiver' ? 'active' : ''}`}
                                    onClick={() => setRole('caregiver')}
                                >
                                    <div className="path-icon"><Briefcase size={32} /></div>
                                    <h3 className="t-bold">I am a caregiver</h3>
                                    <p className="t-sub t-body-sm">I want to provide specialized care for seniors in Jamaica.</p>
                                </div>
                            </div>

                            <div style={{ marginTop: '3rem' }}>
                                <button
                                    className="u-btn-pill"
                                    style={{ padding: '12px 40px', background: role ? 'var(--brand-coral)' : 'var(--text-muted)', opacity: role ? 1 : 0.6 }}
                                    onClick={() => role && setStep(2)}
                                >
                                    Continue
                                </button>
                            </div>
                        </div>
                    ) : (
                        <div className="max-w-500 m-center">
                            <button onClick={() => setStep(1)} className="u-btn-ghost u-flex u-gap-xs" style={{ marginBottom: '2rem', paddingLeft: 0 }}>
                                <ChevronLeft size={18} /> Back
                            </button>

                            <h2 className="t-bold" style={{ fontSize: '2rem' }}>Almost there</h2>
                            <p className="t-sub">Complete your details to join as a {role === 'seeker' ? 'Care Seeker' : 'Caregiver'}.</p>

                            <form className="u-flex u-flex-col u-gap-md" style={{ marginTop: '2.5rem' }} onSubmit={(e) => e.preventDefault()}>
                                <div className="u-grid u-grid-2 u-gap-sm">
                                    <div className="airbnb-input-wrap">
                                        <label>First Name</label>
                                        <input type="text" placeholder="e.g. Jane" />
                                    </div>
                                    <div className="airbnb-input-wrap">
                                        <label>Last Name</label>
                                        <input type="text" placeholder="e.g. Doe" />
                                    </div>
                                </div>

                                <div className="airbnb-input-wrap">
                                    <label>Email Address</label>
                                    <input type="email" placeholder="jane.doe@example.com" />
                                </div>

                                <div className="airbnb-input-wrap">
                                    <label>Phone Number</label>
                                    <input type="tel" placeholder="876-000-0000" />
                                </div>

                                <button className="u-btn-pill" style={{ padding: '14px', marginTop: '1rem', background: 'var(--brand-coral)' }}>
                                    Join Caregiver JA
                                </button>

                                <p className="t-center t-sub t-body-sm" style={{ marginTop: '1rem' }}>
                                    By signing up, I agree to the <span style={{ textDecoration: 'underline' }}>Terms of Service</span>.
                                </p>
                            </form>
                        </div>
                    )}
                </div>
            </div>

            <style>{`
                .join-card-airbnb { background: white; border-radius: var(--radius-xl); padding: 4rem 2rem; border: 1px solid var(--border-subtle); max-width: 800px; margin: 0 auto; }
                
                .path-card {
                    padding: 2.5rem 1.5rem;
                    border: 2px solid var(--border-subtle);
                    border-radius: var(--radius-lg);
                    cursor: pointer;
                    transition: all 0.2s;
                    text-align: center;
                }
                .path-card:hover { border-color: var(--text-main); }
                .path-card.active { border-color: var(--brand-coral); background: var(--brand-coral-soft); }
                
                .path-icon { margin-bottom: 1rem; color: var(--text-sub); }
                .path-card.active .path-icon { color: var(--brand-coral); }
                
                .airbnb-input-wrap {
                    display: flex;
                    flex-direction: column;
                    border: 1px solid var(--border-main);
                    border-radius: 8px;
                    padding: 8px 12px;
                }
                .airbnb-input-wrap label { font-size: 0.65rem; font-weight: 800; color: var(--text-main); text-transform: uppercase; }
                .airbnb-input-wrap input { border: none; padding: 4px 0; font-size: 1rem; color: var(--text-main); outline: none; }
                
                .max-w-700 { max-width: 700px; }
                .max-w-500 { max-width: 500px; }
                .m-center { margin: 0 auto; }
            `}</style>
        </main>
    );
};

export default Apply;
