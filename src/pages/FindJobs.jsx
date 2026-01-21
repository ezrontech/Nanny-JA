import React, { useState } from 'react';
import { MapPin, Clock, Filter, Briefcase, ArrowRight, CheckCircle, Search, ChevronDown, Calendar } from 'lucide-react';
import { useData } from '../context/DataContext';
import { Link } from 'react-router-dom';

const FindJobs = () => {
    const { jobs, filterJobs } = useData();
    const [locationFilter, setLocationFilter] = useState('All Locations');

    const displayedJobs = locationFilter === 'All Locations' ? jobs : filterJobs(locationFilter);

    return (
        <main className="v3-jobs pt-nav">
            {/* 1. JOBS HEADER - "THE CAREER VISION" */}
            <div className="discovery-header">
                <div className="ultra-container">
                    <div className="u-flex-between">
                        <div className="u-flex u-gap-md sticky-filters">
                            <div className="filter-pill active">
                                <MapPin size={18} />
                                <span>{locationFilter}</span>
                                <ChevronDown size={16} />
                                <div className="filter-dropdown">
                                    {['All Locations', 'Kingston 6', 'Kingston 8', 'Kingston 10', 'Barbican', 'Cherry Gardens'].map(loc => (
                                        <div key={loc} onClick={() => setLocationFilter(loc)} className="dropdown-item">
                                            {loc}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="filter-pill">
                                <span>Shift Type</span>
                                <ChevronDown size={16} />
                            </div>

                            <div className="filter-pill">
                                <span>Rate</span>
                                <ChevronDown size={16} />
                            </div>
                        </div>

                        <div className="u-flex u-gap-sm total-indicator">
                            <span className="t-brand t-bold">{displayedJobs.length}</span>
                            <span className="t-sub">Care Jobs Available</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* 2. RESULTS GRID - "OPPORTUNITY LISTING" */}
            <section className="ultra-section-half">
                <div className="ultra-container">
                    <div className="u-grid u-grid-2 u-gap-md">
                        {displayedJobs.map((job) => (
                            <div key={job.id} className="job-card-v3 reveal">
                                <div className="job-card-header">
                                    <div className="u-flex-between">
                                        <span className="job-type-badge">{job.type}</span>
                                        <span className="job-posted u-flex u-gap-xs">
                                            <Calendar size={14} /> {job.posted}
                                        </span>
                                    </div>
                                    <h3 style={{ marginTop: '12px' }}>{job.title}</h3>
                                    <p className="t-bold t-brand" style={{ fontSize: '1.25rem' }}>{job.rate}</p>
                                </div>

                                <div className="job-card-body">
                                    <p className="t-sub" style={{ marginBottom: '20px' }}>{job.description}</p>

                                    <div className="u-flex u-gap-md" style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '20px' }}>
                                        <div className="u-flex u-gap-xs t-sub" style={{ fontSize: '0.9rem' }}>
                                            <MapPin size={16} /> {job.location}
                                        </div>
                                        <div className="u-flex u-gap-xs t-sub" style={{ fontSize: '0.9rem' }}>
                                            <Briefcase size={16} /> {job.family}
                                        </div>
                                    </div>
                                </div>

                                <div className="job-card-footer" style={{ marginTop: '20px' }}>
                                    <button className="u-btn u-btn-primary w-full">Apply for this Role</button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {displayedJobs.length === 0 && (
                        <div className="t-center" style={{ padding: 'var(--space-xl) 0' }}>
                            <h2 className="t-muted">No care opportunities listed in this area</h2>
                            <p className="t-sub">Try expanding your search radius to find more roles.</p>
                            <button onClick={() => setLocationFilter('All Locations')} className="u-btn u-btn-outline" style={{ marginTop: 'var(--space-sm)' }}>
                                Show All Jobs
                            </button>
                        </div>
                    )}
                </div>
            </section>

            <style>{`
                .pt-nav { padding-top: var(--nav-h); }
                
                .discovery-header {
                    background: white;
                    border-bottom: 1px solid var(--border-subtle);
                    padding: 1.5rem 0;
                    position: sticky;
                    top: var(--nav-h);
                    z-index: 100;
                    box-shadow: 0 4px 20px rgba(0,0,0,0.02);
                }

                .filter-pill {
                    padding: 0.75rem 1.5rem;
                    border: 1px solid var(--border-main);
                    border-radius: var(--radius-pill);
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    font-weight: 600;
                    font-size: 0.95rem;
                    position: relative;
                }
                .filter-pill:hover { border-color: var(--text-main); background: var(--bg-page); }
                .filter-pill.active { border-color: var(--brand-teal); color: var(--brand-teal); background: var(--brand-teal-soft); }

                .filter-dropdown {
                    position: absolute;
                    top: calc(100% + 10px);
                    left: 0;
                    background: white;
                    border-radius: var(--radius-md);
                    box-shadow: var(--shadow-lg);
                    width: 200px;
                    display: none;
                    flex-direction: column;
                    z-index: 10;
                    overflow: hidden;
                    border: 1px solid var(--border-subtle);
                }
                .filter-pill:hover .filter-dropdown { display: flex; }
                .dropdown-item {
                    padding: 1rem;
                    transition: all 0.2s;
                    color: var(--text-main);
                }
                .dropdown-item:hover { background: var(--bg-alt); }

                .job-card-v3 {
                    background: white;
                    border-radius: var(--radius-xl);
                    border: 1px solid var(--border-subtle);
                    padding: var(--space-md);
                    transition: all 0.4s ease;
                }
                .job-card-v3:hover {
                    box-shadow: var(--shadow-lg);
                    transform: translateY(-8px);
                    border-color: transparent;
                }

                .job-type-badge {
                    background: var(--brand-teal-soft);
                    color: var(--brand-teal);
                    padding: 6px 16px;
                    border-radius: 50px;
                    font-size: 0.75rem;
                    font-weight: 800;
                    text-transform: uppercase;
                    letter-spacing: 0.05em;
                }
                
                .job-posted {
                    font-size: 0.85rem;
                    color: var(--text-muted);
                }

                .w-full { width: 100%; }

                @media (max-width: 1024px) {
                    .discovery-header { top: calc(var(--nav-h) * 0.75); }
                }
            `}</style>
        </main>
    );
};

export default FindJobs;
