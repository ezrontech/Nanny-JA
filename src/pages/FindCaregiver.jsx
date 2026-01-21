import React, { useState } from 'react';
import { MapPin, Star, Filter, Search, ChevronDown, CheckCircle, SlidersHorizontal, ArrowRight, Heart } from 'lucide-react';
import { useData } from '../context/DataContext';
import { Link } from 'react-router-dom';

const FindCaregiver = () => {
    const { nannies, filterNannies } = useData();
    const [locationFilter, setLocationFilter] = useState('All Locations');

    const displayedCaregivers = locationFilter === 'All Locations' ? nannies : filterNannies(locationFilter);

    return (
        <main className="v3-browse" style={{ paddingTop: 'calc(var(--nav-h) + 1rem)' }}>
            {/* 1. MINIMALIST FILTER STRIP */}
            <div className="filter-strip-airbnb">
                <div className="ultra-container">
                    <div className="u-flex u-gap-sm filter-scroll">
                        <div className="filter-item active">
                            <span onClick={() => setLocationFilter('All Locations')}>All Areas</span>
                        </div>
                        <div className="v-divider-sm" />
                        {['Kingston 6', 'Kingston 8', 'Kingston 10', 'Barbican', 'Cherry Gardens'].map(loc => (
                            <div key={loc}
                                className={`filter-item ${locationFilter === loc ? 'active' : ''}`}
                                onClick={() => setLocationFilter(loc)}>
                                <span>{loc}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* 2. RESULTS SUMMARY */}
            <section style={{ padding: 'var(--space-sm) 0 var(--space-xs)' }}>
                <div className="ultra-container">
                    <div className="u-flex-between">
                        <p className="t-sub t-body-sm">
                            Showing <span className="t-bold t-main">{displayedCaregivers.length}</span> caregivers in {locationFilter}
                        </p>
                        <button className="u-btn-ghost u-flex u-gap-xs">
                            <SlidersHorizontal size={14} />
                            Filters
                        </button>
                    </div>
                </div>
            </section>

            {/* 3. AIRBNB GRID */}
            <section className="ultra-section-half">
                <div className="ultra-container">
                    <div className="u-grid u-grid-4 u-gap-sm">
                        {displayedCaregivers.map((caregiver, i) => (
                            <Link key={caregiver.id} to={`/caregiver/${caregiver.id}`} className="airbnb-card reveal" style={{ animationDelay: `${0.1 * i}s`, textDecoration: 'none' }}>
                                <div className="card-media">
                                    <img src={caregiver.image} alt={caregiver.name} />
                                    <div className="wishlist-btn">
                                        <Heart size={20} />
                                    </div>
                                    <div className="badge-expert">Verified</div>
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

                    {displayedCaregivers.length === 0 && (
                        <div className="t-center" style={{ padding: 'var(--space-xl) 0' }}>
                            <h2 style={{ color: 'var(--text-muted)' }}>No matches found</h2>
                            <p className="t-sub">Try broadening your search criteria.</p>
                            <button onClick={() => setLocationFilter('All Locations')} className="u-btn-pill" style={{ marginTop: 'var(--space-sm)' }}>
                                Reset filters
                            </button>
                        </div>
                    )}
                </div>
            </section>

            <style>{`
                .filter-strip-airbnb {
                    padding: 12px 0;
                    border-bottom: 1px solid var(--border-subtle);
                    background: white;
                    position: sticky;
                    top: var(--nav-h);
                    z-index: 90;
                }
                .filter-scroll {
                    overflow-x: auto;
                    white-space: nowrap;
                    -ms-overflow-style: none;
                    scrollbar-width: none;
                }
                .filter-scroll::-webkit-scrollbar { display: none; }
                
                .filter-item {
                    padding: 8px 16px;
                    cursor: pointer;
                    color: var(--text-sub);
                    font-weight: 500;
                    font-size: 0.9rem;
                    border-bottom: 2px solid transparent;
                    transition: all 0.2s;
                }
                .filter-item:hover { color: var(--text-main); border-color: var(--border-main); }
                .filter-item.active { color: var(--text-main); border-color: var(--text-main); font-weight: 700; }
                
                .v-divider-sm { width: 1px; height: 20px; background: var(--border-subtle); margin: 0 8px; }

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
                
                .t-main { color: var(--text-main); }
            `}</style>
        </main>
    );
};

export default FindCaregiver;
