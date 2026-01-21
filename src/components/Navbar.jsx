import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Heart, ShieldCheck, User, LogOut, Search } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const location = useLocation();

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isHome = location.pathname === '/';

  return (
    <nav className={`ultra-nav ${isScrolled || !isHome ? 'scrolled' : ''}`}>
      <div className="ultra-container u-flex-between w-full">
        {/* BRAND LOGO */}
        <Link to="/" className="u-flex u-gap-xs" style={{ textDecoration: 'none' }}>
          <Heart size={28} color="var(--brand-teal)" fill="var(--brand-teal)" />
          <span style={{
            fontFamily: 'var(--font-h)',
            fontSize: '1.4rem',
            fontWeight: 800,
            color: 'var(--brand-teal)',
            letterSpacing: '-0.02em'
          }}>
            caregiver<span style={{ color: 'var(--brand-coral)' }}>ja</span>
          </span>
        </Link>

        {/* DESKTOP NAV */}
        <div className="u-nav-links u-flex u-gap-md">
          <Link to="/caregivers" className="nav-link">Find a Caregiver</Link>
          <Link to="/jobs" className="nav-link">Browse Jobs</Link>

          <div className="nav-divider" />

          {user ? (
            <div className="u-flex u-gap-sm">
              <span className="user-greeting">Hi, {user.name.split(' ')[0]}</span>
              <button onClick={logout} className="u-btn-ghost">
                Exit
              </button>
            </div>
          ) : (
            <div className="u-flex u-gap-md">
              <Link to="/login" className="nav-link" style={{ fontWeight: 600 }}>Login</Link>
              <Link to="/apply" className="u-btn-pill">
                Join
              </Link>
            </div>
          )}
        </div>

        {/* MOBILE TOGGLE */}
        <button
          className="mobile-toggle"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-main)' }}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* MOBILE OVERLAY */}
      <div className={`mobile-overlay ${isMenuOpen ? 'open' : ''}`}>
        <div className="mobile-overlay-content">
          <Link to="/caregivers" className="mobile-link">Find a Caregiver</Link>
          <Link to="/jobs" className="mobile-link">Browse Jobs</Link>
          <div className="mobile-divider" />
          {user ? (
            <>
              <span className="mobile-greeting">Welcome, {user.name}</span>
              <button onClick={logout} className="u-btn u-btn-primary w-full">Sign Out</button>
            </>
          ) : (
            <>
              <Link to="/login" className="mobile-link">Log In</Link>
              <Link to="/apply" className="u-btn u-btn-primary w-full">Join Caregiver JA</Link>
            </>
          )}
        </div>
      </div>

      <style>{`
                .nav-link {
                    text-decoration: none;
                    font-weight: 500;
                    color: var(--text-main);
                    transition: all 0.2s ease;
                    font-size: 0.95rem;
                    padding: 8px 12px;
                    border-radius: 8px;
                }
                .nav-link:hover { background: var(--bg-alt); }

                .nav-divider { width: 1px; height: 24px; background: var(--border-main); margin: 0 8px; }

                .u-btn-pill {
                    background: var(--brand-teal);
                    color: white;
                    padding: 8px 24px;
                    border-radius: 999px;
                    text-decoration: none;
                    font-weight: 700;
                    font-size: 0.9rem;
                    transition: all 0.3s ease;
                }
                .u-btn-pill:hover { transform: scale(1.05); box-shadow: var(--shadow-md); }

                .u-btn-ghost {
                    background: none;
                    border: 1px solid var(--border-main);
                    padding: 6px 16px;
                    border-radius: 999px;
                    cursor: pointer;
                    font-weight: 600;
                    font-size: 0.85rem;
                    color: var(--text-sub);
                }

                .user-greeting { font-weight: 600; font-size: 0.95rem; color: var(--text-main); }

                .mobile-toggle { display: none; }
                
                .mobile-overlay {
                    position: fixed;
                    top: var(--nav-h);
                    left: 0; right: 0; bottom: 0;
                    background: white;
                    z-index: 999;
                    transform: translateY(-100%);
                    transition: transform 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
                    opacity: 0;
                    pointer-events: none;
                }
                .mobile-overlay.open { transform: translateY(0); opacity: 1; pointer-events: auto; }
                
                .mobile-overlay-content { padding: 2rem; display: flex; flex-direction: column; gap: 1.5rem; }
                
                .mobile-link {
                    font-size: 1.5rem;
                    font-weight: 700;
                    text-decoration: none;
                    color: var(--text-main);
                }
                .mobile-divider { height: 1px; background: var(--border-subtle); margin: 1rem 0; }

                @media (max-width: 1024px) {
                    .u-nav-links { display: none !important; }
                    .mobile-toggle { display: block !important; }
                }

                .w-full { width: 100%; }
            `}</style>
    </nav>
  );
};

export default Navbar;
