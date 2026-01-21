import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Globe, Facebook, Twitter, Instagram } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="ultra-footer">
            <div className="ultra-container">
                <div className="footer-grid">
                    {/* BRAND SECTION */}
                    <div className="footer-brand">
                        <Link to="/" className="u-flex u-gap-xs u-align-center" style={{ textDecoration: 'none', marginBottom: 'var(--space-sm)' }}>
                            <Heart size={24} color="var(--brand-teal)" fill="var(--brand-teal)" />
                            <span style={{
                                fontFamily: 'var(--font-h)',
                                fontSize: '1.2rem',
                                fontWeight: 800,
                                color: 'var(--brand-teal)',
                                letterSpacing: '-0.02em'
                            }}>
                                caregiver<span style={{ color: 'var(--brand-coral)' }}>ja</span>
                            </span>
                        </Link>
                        <p className="t-sub t-body-xs">
                            The most trusted platform for elderly and adult care in Jamaica. Connecting families with heart-centered professionals.
                        </p>
                    </div>

                    {/* LINKS COLUMNS */}
                    <div className="footer-links-col">
                        <h4 className="t-bold t-body-sm">Support</h4>
                        <Link to="#">Help Center</Link>
                        <Link to="#">Safety Information</Link>
                        <Link to="#">Cancellation options</Link>
                        <Link to="#">Report a concern</Link>
                    </div>

                    <div className="footer-links-col">
                        <h4 className="t-bold t-body-sm">Caregiving</h4>
                        <Link to="/caregivers">Find a Caregiver</Link>
                        <Link to="/apply">Join as a Caregiver</Link>
                        <Link to="#">Insurance coverage</Link>
                        <Link to="#">Resources</Link>
                    </div>

                    <div className="footer-links-col">
                        <h4 className="t-bold t-body-sm">Caregiver JA</h4>
                        <Link to="#">Newsroom</Link>
                        <Link to="#">Learn about new features</Link>
                        <Link to="#">Letter from our founders</Link>
                        <Link to="#">Careers</Link>
                    </div>
                </div>

                <div className="footer-divider" />

                <div className="footer-bottom">
                    <div className="footer-bottom-left">
                        <span className="t-sub t-body-xs">© 2026 Caregiver JA, Ltd.</span>
                        <span className="dot" />
                        <Link to="#" className="t-body-xs">Privacy</Link>
                        <span className="dot" />
                        <Link to="#" className="t-body-xs">Terms</Link>
                        <span className="dot" />
                        <Link to="#" className="t-body-xs">Sitemap</Link>
                    </div>

                    <div className="footer-bottom-right">
                        <div className="u-flex u-gap-sm u-align-center">
                            <button className="footer-btn">
                                <Globe size={16} />
                                <span>English (US)</span>
                            </button>
                            <button className="footer-btn">
                                <span>$ JMD</span>
                            </button>
                            <div className="social-links">
                                <Facebook size={18} />
                                <Twitter size={18} />
                                <Instagram size={18} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
                .ultra-footer {
                    background: var(--bg-alt);
                    padding: var(--space-xl) 0 var(--space-md);
                    border-top: 1px solid var(--border-subtle);
                    margin-top: var(--space-xl);
                }
                .footer-grid {
                    display: grid;
                    grid-template-columns: 2fr 1fr 1fr 1fr;
                    gap: var(--space-lg);
                    margin-bottom: var(--space-lg);
                }
                .footer-brand p {
                    max-width: 280px;
                    line-height: 1.6;
                }
                .footer-links-col {
                    display: flex;
                    flex-direction: column;
                    gap: 12px;
                }
                .footer-links-col h4 {
                    margin-bottom: 4px;
                    color: var(--text-main);
                }
                .footer-links-col a {
                    text-decoration: none;
                    color: var(--text-main);
                    font-size: 0.9rem;
                    transition: all 0.2s ease;
                }
                .footer-links-col a:hover {
                    text-decoration: underline;
                }
                .footer-divider {
                    height: 1px;
                    background: var(--border-subtle);
                    margin: var(--space-md) 0;
                }
                .footer-bottom {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    flex-wrap: wrap;
                    gap: var(--space-md);
                }
                .footer-bottom-left {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    color: var(--text-main);
                }
                .footer-bottom-left a {
                    text-decoration: none;
                    color: var(--text-main);
                }
                .footer-bottom-left a:hover {
                    text-decoration: underline;
                }
                .dot::after {
                    content: "·";
                    font-weight: bold;
                }
                .footer-btn {
                    background: none;
                    border: none;
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    font-size: 0.9rem;
                    font-weight: 600;
                    color: var(--text-main);
                    cursor: pointer;
                    padding: 8px;
                    border-radius: 8px;
                    transition: background 0.2s ease;
                }
                .footer-btn:hover {
                    background: rgba(0,0,0,0.05);
                }
                .social-links {
                    display: flex;
                    gap: var(--space-sm);
                    margin-left: var(--space-sm);
                    color: var(--text-main);
                }
                .social-links svg {
                    cursor: pointer;
                    transition: color 0.2s ease;
                }
                .social-links svg:hover {
                    color: var(--brand-teal);
                }

                @media (max-width: 768px) {
                    .footer-grid {
                        grid-template-columns: 1fr;
                        gap: var(--space-md);
                    }
                    .footer-bottom {
                        flex-direction: column;
                        align-items: flex-start;
                    }
                }
            `}</style>
        </footer>
    );
};

export default Footer;
