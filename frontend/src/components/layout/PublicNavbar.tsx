import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Shield, Menu, X, ArrowRight } from 'lucide-react';

const PublicNavbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Features', path: '/features' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
      background: 'linear-gradient(to right, #0ea5e9, #6366f1)',
      backdropFilter: 'blur(16px)',
      borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
      transition: 'all 0.3s ease',
      height: 80, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '0 40px',
      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)'
    }}>
      <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
        <div style={{
          width: 40, height: 40, borderRadius: 10,
          background: 'linear-gradient(135deg, #0ea5e9, #6366f1)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 4px 12px rgba(14, 165, 233, 0.3)'
        }}>
          <Shield size={22} color="#fff" />
        </div>
        <span style={{ fontWeight: 900, fontSize: 22, letterSpacing: '-0.03em', color: '#fff' }}>
          SafeGuard<span style={{ color: '#0ea5e9' }}>Pro</span>
        </span>
      </Link>

      {/* Desktop Links */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 32 }} className="hide-on-mobile">
        {navLinks.map(link => (
          <Link
            key={link.name}
            to={link.path}
            style={{
              color: '#fff',
              fontWeight: 600, fontSize: 15, textDecoration: 'none',
              transition: 'all 0.2s',
              opacity: isActive(link.path) ? 1 : 0.8,
              borderBottom: isActive(link.path) ? '2px solid #fff' : '2px solid transparent',
              paddingBottom: 4
            }}
          >
            {link.name}
          </Link>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }} className="hide-on-mobile">
        <Link to="/login" style={{
          color: '#fff',
          fontWeight: 700, fontSize: 14, textDecoration: 'none',
          padding: '10px 20px', borderRadius: 10,
          border: '1px solid rgba(255,255,255,0.4)',
          transition: 'all 0.2s'
        }}>
          Log In
        </Link>
        <Link to="/signup" style={{
          background: '#fff',
          color: '#0ea5e9', fontWeight: 800, fontSize: 14, textDecoration: 'none',
          padding: '10px 22px', borderRadius: 10,
          display: 'flex', alignItems: 'center', gap: 6,
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)'
        }}>
          Get Started <ArrowRight size={16} />
        </Link>
      </div>

      {/* Mobile Toggle */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        style={{ display: 'none', background: 'none', border: 'none', cursor: 'pointer', color: scrolled ? '#0f172a' : '#fff' }}
        className="show-on-mobile"
      >
        {mobileOpen ? <X size={28} /> : <Menu size={28} />}
      </button>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div style={{
          position: 'fixed', top: 80, left: 0, right: 0, bottom: 0,
          background: 'rgba(15, 23, 42, 0.98)', backdropFilter: 'blur(20px)', zIndex: 999, display: 'flex', flexDirection: 'column',
          padding: 40, gap: 24
        }}>
          {navLinks.map(link => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setMobileOpen(false)}
              style={{ color: '#fff', fontWeight: 700, fontSize: 24, textDecoration: 'none' }}
            >
              {link.name}
            </Link>
          ))}
          <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 16 }}>
            <Link to="/login" onClick={() => setMobileOpen(false)} style={{
              textAlign: 'center', padding: 16, borderRadius: 12, border: '1px solid rgba(255,255,255,0.1)',
              textDecoration: 'none', color: '#fff', fontWeight: 700
            }}>
              Log In
            </Link>
            <Link to="/signup" onClick={() => setMobileOpen(false)} style={{
              textAlign: 'center', padding: 16, borderRadius: 12, background: '#0ea5e9',
              textDecoration: 'none', color: '#fff', fontWeight: 700
            }}>
              Sign Up
            </Link>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .hide-on-mobile { display: none !important; }
          .show-on-mobile { display: block !important; }
        }
      `}</style>
    </nav>
  );
};

export default PublicNavbar;
