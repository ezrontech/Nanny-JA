import React from 'react';
import { Link } from 'react-router-dom';
import { Search, MapPin, Star, ShieldCheck, Heart, Users, ArrowRight, Shield, CheckCircle, Calendar } from 'lucide-react';
import { useData } from '../context/DataContext';
import heroBg from '../assets/hero-bg.png';
import caregiverImg from '../assets/profile-placeholder.png';

const Home = () => {
    const { nannies } = useData();

    return (
        <main className="v3-home">
            {/* 1. CLEAN DISCOVERY HERO */}
            <section className="hero-airbnb">
                <div className="ultra-container">
                    <div className="hero-inner reveal">
                        <div className="hero-text-center">
                            <h1 style={{ color: 'var(--text-main)', marginBottom: 'var(--space-sm)' }}>
                                Find the perfect <span className="t-brand">caregiver</span> <br /> for your loved ones.
                            </h1>
                        </div>

                        {/* LUXURY SEARCH BAR - "THE AIRBNB PILL" */}
                        <div className="floating-search-wrap">
                            <div className="search-pill-v2">
                                <div className="search-section">
                                    <label>Location</label>
                                    <input type="text" placeholder="Where in Kingston?" />
                                </div>
                                <div className="v-divider" />
                                <div className="search-section">
                                    <label>Care Type</label>
                                    <select>
                                        <option>Companionship</option>
                                        <option>Mobility Support</option>
                                        <option>Dementia Care</option>
                                        <option>Medical Support</option>
                                    </select>
                                </div>
                                <div className="v-divider" />
                                <div className="search-section">
                                    <label>When</label>
                                    <div className="u-flex u-gap-xs">
                                        <Calendar size={14} className="t-muted" />
                                        <span>Add dates</span>
                                    </div>
                                </div>
                                <Link to="/caregivers" className="search-btn-v2">
                                    <Search size={20} />
                                    <span>Search</span>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 2. VALUE PROPS - "THE TRUST STRIP" */}
            <section className="ultra-section-half">
                <div className="ultra-container">
                    <div className="u-grid u-grid-3 u-gap-lg">
                        <div className="trust-item reveal" style={{ animationDelay: '0.2s' }}>
                            <ShieldCheck size={32} className="t-brand" />
                            <div className="u-flex-col">
                                <h4 className="t-bold">Verified Backgrounds</h4>
                                <p className="t-sub t-body-sm">Every caregiver is thoroughly vetted for your peace of mind.</p>
                            </div>
                        </div>
                        <div className="trust-item reveal" style={{ animationDelay: '0.3s' }}>
                            <Star size={32} className="t-brand" />
                            <div className="u-flex-col">
                                <h4 className="t-bold">Qualified Specialists</h4>
                                <p className="t-sub t-body-sm">Specialized care for dementia, mobility, and wellness support.</p>
                            </div>
                        </div>
                        <div className="trust-item reveal" style={{ animationDelay: '0.4s' }}>
                            <Heart size={32} className="t-brand" />
                            <div className="u-flex-col">
                                <h4 className="t-bold">Direct Connection</h4>
                                <p className="t-sub t-body-sm">Message and book caregivers directly with zero brokerage fees.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. DISCOVERY GRID */}
            <section className="ultra-section-half" style={{ background: 'var(--bg-alt)' }}>
                <div className="ultra-container">
                    <div className="u-flex-between" style={{ marginBottom: 'var(--space-md)' }}>
                        <div>
                            <h2 style={{ fontSize: '1.8rem' }}>Discover top-rated caregivers in Kingston</h2>
                            <p className="t-sub t-body-xs">Expert support available across Kingston</p>
                        </div>
                        <Link to="/caregivers" className="t-brand t-bold t-body-sm" style={{ textDecoration: 'underline' }}>Show all</Link>
                    </div>

                    <div className="u-grid u-grid-4 u-gap-sm">
                        {nannies.slice(0, 4).map((caregiver, i) => (
                            <Link key={caregiver.id} to={`/caregiver/${caregiver.id}`} className="airbnb-card reveal" style={{ animationDelay: `${0.1 * i}s`, textDecoration: 'none' }}>
                                <div className="card-media">
                                    <img src={caregiver.image} alt={caregiver.name} />
                                    <div className="wishlist-btn">
                                        <Heart size={20} />
                                    </div>
                                    <div className="badge-expert">Expert</div>
                                </div>
                                <div className="card-info">
                                    <div className="u-flex-between">
                                        <h4 className="t-bold">{caregiver.location}</h4>
                                        <div className="u-flex u-gap-xs">
                                            <Star size={14} fill="currentColor" />
                                            <span className="t-bold">{caregiver.rating}</span>
                                        </div>
                                    </div>
                                    <p className="t-sub t-body-sm">{caregiver.name}</p>
                                    <p className="t-sub t-body-sm" style={{ marginTop: '4px' }}>{caregiver.experience} experience</p>
                                    <div style={{ marginTop: '8px' }}>
                                        <span className="t-bold t-body-sm" style={{ color: 'var(--text-main)' }}>{caregiver.rate}</span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* 4. SERVICE HIGHLIGHTS */}
            <section className="ultra-section">
                <div className="ultra-container">
                    <div className="hero-text-center" style={{ marginBottom: 'var(--space-lg)' }}>
                        <h2 style={{ fontSize: '2.2rem' }}>Care that feels like family.</h2>
                        <p className="t-sub">Our caregivers specialize in various levels of support to match your specific needs.</p>
                    </div>

                    <div className="u-grid u-grid-4 u-gap-md">
                        {[
                            { title: 'Dementia Care', desc: 'Compassionate cognitive support and safety monitoring.', icon: <Users size={28} /> },
                            { title: 'Mobility Support', desc: 'Assistance with walking, transfers, and daily exercise.', icon: <ArrowRight size={28} /> },
                            { title: 'Wellness Checks', desc: 'Regular monitoring of vitals and emotional well-being.', icon: <CheckCircle size={28} /> },
                            { title: 'Post-Op Recovery', desc: 'Short-term intensive support following hospital stays.', icon: <Shield size={28} /> }
                        ].map((service, i) => (
                            <div key={i} className="service-card reveal" style={{ animationDelay: `${i * 0.1}s` }}>
                                <div className="service-icon">{service.icon}</div>
                                <h4 className="t-bold">{service.title}</h4>
                                <p className="t-sub t-body-sm">{service.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 5. WHY CHOOSE US (DUAL SIDED) */}
            <section className="ultra-section-half" style={{ background: 'var(--bg-alt)' }}>
                <div className="ultra-container">
                    <div className="u-grid u-grid-2 u-gap-xl">
                        {/* FOR FAMILIES */}
                        <div className="choice-block reveal">
                            <h3 style={{ marginBottom: 'var(--space-sm)' }}>For Families</h3>
                            <ul className="choice-list">
                                <li>
                                    <CheckCircle size={20} className="t-brand" />
                                    <div>
                                        <p className="t-bold">Rigorous Vetting</p>
                                        <p className="t-sub t-body-sm">Every caregiver undergoes background checks and reference verification.</p>
                                    </div>
                                </li>
                                <li>
                                    <CheckCircle size={20} className="t-brand" />
                                    <div>
                                        <p className="t-bold">Direct Communication</p>
                                        <p className="t-sub t-body-sm">Message and interview caregivers directly on our platform.</p>
                                    </div>
                                </li>
                                <li>
                                    <CheckCircle size={20} className="t-brand" />
                                    <div>
                                        <p className="t-bold">Flexible Booking</p>
                                        <p className="t-sub t-body-sm">Book for a few hours, a weekend, or full-time live-in care.</p>
                                    </div>
                                </li>
                            </ul>
                            <Link to="/caregivers" className="u-btn-pill" style={{ background: 'var(--brand-teal)', marginTop: '2rem' }}>Find a caregiver</Link>
                        </div>

                        {/* FOR CAREGIVERS */}
                        <div className="choice-block reveal">
                            <h3 style={{ marginBottom: 'var(--space-sm)' }}>For Caregivers</h3>
                            <ul className="choice-list">
                                <li>
                                    <CheckCircle size={20} className="t-brand" />
                                    <div>
                                        <p className="t-bold">Keep 100% of Earnings</p>
                                        <p className="t-sub t-body-sm">Zero commission fees taken from your service rates.</p>
                                    </div>
                                </li>
                                <li>
                                    <CheckCircle size={20} className="t-brand" />
                                    <div>
                                        <p className="t-bold">Work Your Own Way</p>
                                        <p className="t-sub t-body-sm">Choose your own hours, rates, and the clients you want to serve.</p>
                                    </div>
                                </li>
                                <li>
                                    <CheckCircle size={20} className="t-brand" />
                                    <div>
                                        <p className="t-bold">Professional Support</p>
                                        <p className="t-sub t-body-sm">Access to resources and a community of professional caregivers.</p>
                                    </div>
                                </li>
                            </ul>
                            <Link to="/apply" className="u-btn-pill" style={{ background: 'var(--brand-coral)', marginTop: '2rem' }}>Join the community</Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* 6. LIFESTYLE BANNER */}
            <section className="ultra-section">
                <div className="ultra-container">
                    <div className="lifestyle-banner reveal">
                        <img src={heroBg} alt="Dignified Care" className="lifestyle-img" />
                        <div className="lifestyle-content">
                            <h2 className="t-white" style={{ fontSize: '2.5rem' }}>The support they <br /> need, in the home <br /> they love.</h2>
                            <p className="t-white t-sub" style={{ margin: '1rem 0 2rem', maxWidth: '400px' }}>Active, engaging support that helps seniors maintain their passions and independence.</p>
                            <Link to="/caregivers" className="u-btn" style={{ background: 'white', color: 'black', borderRadius: '8px' }}>
                                Get Started
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            <style>{`
                .hero-airbnb {
                    padding: var(--space-xl) 0 var(--space-md);
                    background: white;
                    border-bottom: 1px solid var(--border-subtle);
                }
                .hero-text-center { text-align: center; max-width: 800px; margin: 0 auto; }
                
                .floating-search-wrap {
                    margin-top: var(--space-md);
                    display: flex;
                    justify-content: center;
                }
                
                .search-pill-v2 {
                    background: white;
                    border: 1px solid var(--border-main);
                    border-radius: 999px;
                    display: flex;
                    align-items: center;
                    padding: 8px;
                    box-shadow: 0 10px 30px rgba(0,0,0,0.08);
                    transition: all 0.3s ease;
                }
                .search-pill-v2:hover { box-shadow: 0 15px 40px rgba(0,0,0,0.12); border-color: transparent; }
                
                .search-section { padding: 8px 32px; display: flex; flex-direction: column; min-width: 180px; }
                .search-section label { font-size: 0.75rem; font-weight: 800; color: var(--text-main); margin-bottom: 2px; }
                .search-section input, .search-section select { border: none; background: none; font-size: 0.95rem; color: var(--text-sub); outline: none; padding: 0; }
                
                .v-divider { width: 1px; height: 32px; background: var(--border-subtle); }
                
                .search-btn-v2 {
                    background: var(--brand-coral);
                    color: white;
                    padding: 12px 24px;
                    border-radius: 999px;
                    text-decoration: none;
                    display: flex; align-items: center; gap: 8px;
                    font-weight: 700;
                    margin-left: 8px;
                }
                .search-btn-v2:hover { filter: brightness(1.1); }
                
                .trust-item { display: flex; align-items: start; gap: var(--space-sm); }
                .t-body-sm { font-size: 0.9rem; }
                
                .airbnb-card { display: flex; flex-direction: column; gap: 12px; }
                .card-media {
                    width: 100%;
                    aspect-ratio: 1/1;
                    border-radius: var(--radius-lg);
                    overflow: hidden;
                    position: relative;
                }
                .card-media img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.6s ease; }
                .airbnb-card:hover .card-media img { transform: scale(1.05); }
                
                .wishlist-btn { position: absolute; top: 12px; right: 12px; color: white; opacity: 0.8; }
                .badge-expert { position: absolute; top: 12px; left: 12px; background: white; padding: 4px 12px; border-radius: 999px; font-weight: 800; font-size: 0.75rem; box-shadow: var(--shadow-sm); }
                
                .lifestyle-banner {
                    width: 100%;
                    height: 500px;
                    border-radius: var(--radius-xl);
                    overflow: hidden;
                    position: relative;
                }
                .lifestyle-img { width: 100%; height: 100%; object-fit: cover; }
                .lifestyle-content {
                    position: absolute;
                    top: 0; left: 0; right: 0; bottom: 0;
                    background: linear-gradient(to right, rgba(0,0,0,0.6) 0%, transparent 100%);
                    display: flex; flex-direction: column; justify-content: center;
                    padding: var(--space-lg);
                }

                .service-card { border: 1px solid var(--border-subtle); padding: var(--space-md); border-radius: var(--radius-lg); background: white; transition: all 0.3s ease; }
                .service-card:hover { border-color: var(--brand-teal); transform: translateY(-4px); box-shadow: var(--shadow-sm); }
                .service-icon { color: var(--brand-teal); margin-bottom: 12px; }
                
                .choice-block { background: white; padding: var(--space-lg); border-radius: var(--radius-xl); border: 1px solid var(--border-subtle); }
                .choice-list { list-style: none; margin: var(--space-md) 0; display: flex; flex-direction: column; gap: 20px; }
                .choice-list li { display: flex; gap: 16px; align-items: start; }
                
                @media (max-width: 1024px) {
                    .search-pill-v2 { flex-direction: column; border-radius: 24px; padding: 16px; width: 100%; max-width: 500px; }
                    .search-section { padding: 12px; border-bottom: 1px solid var(--border-subtle); width: 100%; }
                    .v-divider { display: none; }
                    .search-btn-v2 { margin: 16px 0 0; width: 100%; justify-content: center; }
                    .lifestyle-banner { height: auto; min-height: 400px; }
                    .u-grid-2 { grid-template-columns: 1fr; }
                }
            `}</style>
        </main>
    );
};

export default Home;
