import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { MapPin, Star, ShieldCheck, Clock, Calendar, CheckCircle, ArrowLeft, MessageCircle, Phone, Heart, Share, Flag } from 'lucide-react';
import { useData } from '../context/DataContext';

const CaregiverProfile = () => {
    const { id } = useParams();
    const { nannies } = useData();

    const caregiver = nannies.find(n => n.id === parseInt(id));

    if (!caregiver) return (
        <div className="pt-nav ultra-container t-center" style={{ padding: 'var(--space-xl) 0' }}>
            <h2>Caregiver not found</h2>
            <Link to="/caregivers" className="u-btn-pill" style={{ marginTop: 'var(--space-sm)' }}>Back to Search</Link>
        </div>
    );

    return (
        <main className="v3-profile" style={{ paddingTop: 'var(--nav-h)' }}>
            <div className="ultra-container">
                {/* 1. HEADER AREA */}
                <div className="profile-header-strip u-flex-between">
                    <Link to="/caregivers" className="u-flex u-gap-xs t-main t-bold" style={{ textDecoration: 'none' }}>
                        <ArrowLeft size={18} /> Back
                    </Link>
                    <div className="u-flex u-gap-md">
                        <button className="u-btn-ghost u-flex u-gap-xs"><Share size={16} /> Share</button>
                        <button className="u-btn-ghost u-flex u-gap-xs"><Heart size={16} /> Save</button>
                    </div>
                </div>

                <h1 style={{ marginTop: '1rem', fontSize: '2rem' }}>{caregiver.name}</h1>
                <div className="u-flex u-gap-sm t-sub t-body-sm" style={{ marginTop: '0.5rem' }}>
                    <div className="u-flex u-gap-xs"><Star size={14} fill="currentColor" /> <span className="t-main t-bold">{caregiver.rating}</span> • <span style={{ textDecoration: 'underline' }}>{caregiver.reviews} reviews</span></div>
                    <span>•</span>
                    <div className="u-flex u-gap-xs t-main t-bold"><ShieldCheck size={14} /> Verified Professional</div>
                    <span>•</span>
                    <div className="u-flex u-gap-xs"><MapPin size={14} /> {caregiver.location}</div>
                </div>

                {/* 2. IMAGE GRID (Simplified Airbnb Large Hero) */}
                <div className="profile-image-hero" style={{ marginTop: '1.5rem' }}>
                    <img src={caregiver.image} alt={caregiver.name} />
                </div>

                {/* 3. CONTENT SPLIT */}
                <div className="u-grid u-grid-12 u-gap-xl" style={{ marginTop: 'var(--space-md)' }}>

                    {/* LEFT: MAIN INFO */}
                    <div className="col-span-8">
                        <div className="u-flex-between">
                            <div>
                                <h2 style={{ fontSize: '1.4rem' }}>Professional Caregiver hosted by {caregiver.name.split(' ')[0]}</h2>
                                <p className="t-sub t-body-sm">{caregiver.experience} experience • {caregiver.availability}</p>
                            </div>
                            <img src={caregiver.image} alt="Host" style={{ width: '56px', height: '56px', borderRadius: '50%', objectFit: 'cover' }} />
                        </div>

                        <div className="section-divider" />

                        <div className="profile-trait u-flex u-gap-md">
                            <Shield size={24} />
                            <div>
                                <h4 className="t-bold">Highly experienced</h4>
                                <p className="t-sub t-body-sm">This caregiver has provided over {caregiver.experience} of dedicated support.</p>
                            </div>
                        </div>

                        <div className="profile-trait u-flex u-gap-md" style={{ marginTop: '1.5rem' }}>
                            <CheckCircle size={24} />
                            <div>
                                <h4 className="t-bold">Certified Specialist</h4>
                                <p className="t-sub t-body-sm">Specialized in {caregiver.specialties.join(', ')}.</p>
                            </div>
                        </div>

                        <div className="section-divider" />

                        <p className="t-main" style={{ lineHeight: '1.6', fontSize: '1.1rem' }}>
                            {caregiver.bio}
                        </p>

                        <div className="section-divider" />

                        <h3>What this caregiver offers</h3>
                        <div className="u-grid u-grid-2 u-gap-sm" style={{ marginTop: '1rem' }}>
                            {caregiver.specialties.map((s, i) => (
                                <div key={i} className="u-flex u-gap-md t-main">
                                    <CheckCircle size={20} className="t-muted" />
                                    <span>{s}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* RIGHT: STICKY BOOKING WIDGET */}
                    <div className="col-span-4">
                        <div className="booking-widget-airbnb">
                            <div className="u-flex-between">
                                <div>
                                    <span className="t-bold t-body-lg" style={{ fontSize: '1.5rem' }}>{caregiver.rate}</span>
                                    <span className="t-sub t-body-sm"> / hour</span>
                                </div>
                                <div className="u-flex u-gap-xs t-body-sm">
                                    <Star size={14} fill="currentColor" />
                                    <span className="t-bold">{caregiver.rating}</span>
                                    <span className="t-sub">({caregiver.reviews})</span>
                                </div>
                            </div>

                            <div className="booking-form-mini">
                                <div className="form-row border-full">
                                    <div className="form-col border-right">
                                        <label>FREQUENCY</label>
                                        <span>Full-Time</span>
                                    </div>
                                    <div className="form-col">
                                        <label>START DATE</label>
                                        <span>Add date</span>
                                    </div>
                                </div>
                                <div className="form-row border-bottom-only">
                                    <div className="form-col">
                                        <label>SPECIAL NEEDS</label>
                                        <span>1 Adult / Senior</span>
                                    </div>
                                </div>
                            </div>

                            <button className="u-btn-pill w-full" style={{ padding: '14px', marginTop: '16px', background: 'var(--brand-coral)' }}>
                                Check Availability
                            </button>

                            <p className="t-center t-sub t-body-sm" style={{ marginTop: '12px' }}>
                                You won't be charged yet
                            </p>

                            <div className="u-flex-between" style={{ marginTop: '1.5rem' }}>
                                <span className="t-sub" style={{ textDecoration: 'underline' }}>Service Fee</span>
                                <span className="t-sub">$0</span>
                            </div>
                            <div className="section-divider" style={{ margin: '16px 0' }} />
                            <div className="u-flex-between t-bold t-main">
                                <span>Total (est. per hour)</span>
                                <span>{caregiver.rate}</span>
                            </div>
                        </div>

                        <div className="t-center" style={{ marginTop: '1.5rem' }}>
                            <button className="u-btn-ghost u-flex u-gap-xs" style={{ border: 'none' }}>
                                <Flag size={14} /> Report this profile
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
                .profile-header-strip { padding: 1.5rem 0 0.5rem; }
                .profile-image-hero {
                    width: 100%;
                    height: 500px;
                    border-radius: var(--radius-lg);
                    overflow: hidden;
                }
                .profile-image-hero img { width: 100%; height: 100%; object-fit: cover; }
                
                .section-divider { height: 1px; background: var(--border-subtle); margin: 2rem 0; }
                
                .booking-widget-airbnb {
                    border: 1px solid var(--border-main);
                    border-radius: var(--radius-lg);
                    padding: 24px;
                    box-shadow: 0 6px 16px rgba(0,0,0,0.12);
                    position: sticky;
                    top: calc(var(--nav-h) + 2rem);
                }
                
                .booking-form-mini {
                    border: 1px solid var(--text-muted);
                    border-radius: 8px;
                    margin-top: 24px;
                    overflow: hidden;
                }
                .form-row { display: flex; }
                .form-row.border-full { border-bottom: 1px solid var(--text-muted); }
                .form-col { flex: 1; padding: 10px 12px; display: flex; flex-direction: column; }
                .form-col label { font-size: 0.65rem; font-weight: 800; color: var(--text-main); }
                .form-col span { font-size: 0.85rem; color: var(--text-sub); }
                .border-right { border-right: 1px solid var(--text-muted); }
                
                .col-span-8 { grid-column: span 8; }
                .col-span-4 { grid-column: span 4; }

                @media (max-width: 1024px) {
                    .col-span-8, .col-span-4 { grid-column: span 12; }
                    .booking-widget-airbnb { position: static; margin-top: 2rem; }
                    .profile-image-hero { height: 350px; }
                }
                
                .t-body-lg { font-size: 1.25rem; }
                .t-main { color: var(--text-main); }
            `}</style>
        </main>
    );
};

export default CaregiverProfile;
