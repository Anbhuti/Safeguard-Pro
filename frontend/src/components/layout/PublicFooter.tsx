import { HashLink as Link } from 'react-router-hash-link';
import { Shield, Globe, Mail, Phone, MapPin, Instagram, Facebook, Twitter } from 'lucide-react';

const PublicFooter: React.FC = () => {
  return (
    <footer style={{ background: '#0f172a', color: '#94a3b8', padding: '80px 40px 40px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 48, marginBottom: 60 }}>
          {/* Brand Info */}
          <div>
            <Link smooth to="/#" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none', marginBottom: 24 }}>
              <div style={{
                width: 36, height: 36, borderRadius: 9,
                background: 'linear-gradient(135deg, #0ea5e9, #6366f1)',
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>
                <Shield size={20} color="#fff" />
              </div>
              <span style={{ fontWeight: 900, fontSize: 20, letterSpacing: '-0.03em', color: '#fff' }}>
                SafeGuard<span style={{ color: '#0ea5e9' }}>Pro</span>
              </span>
            </Link>
            <p style={{ lineHeight: 1.7, fontSize: 14, marginBottom: 24 }}>
              Empowering cities with AI-driven crime prediction and real-time safety mapping. Our mission is to make the world a safer place through technology and data.
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              {[
                { Icon: Instagram, url: 'https://www.instagram.com/chicagopolicedepartment/' },
                { Icon: Facebook, url: 'https://www.facebook.com/ChicagoPoliceDepartment/' },
                { Icon: Twitter, url: 'https://x.com/Chicago_Police' },
                { Icon: Mail, url: 'mailto:CLEARPATH@chicagopolice.org' },
                { Icon: Phone, url: 'tel:3127466000' },
                { Icon: Globe, url: 'https://www.chicagopolice.org/' }
              ].map(({ Icon, url }, i) => (
                <a key={i} href={url} target="_blank" rel="noopener noreferrer" style={{
                  width: 36, height: 36, borderRadius: '50%', background: 'rgba(255,255,255,0.05)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff',
                  transition: 'all 0.2s'
                }} onMouseEnter={e => {
                  e.currentTarget.style.background = '#0ea5e9';
                  e.currentTarget.style.transform = 'translateY(-3px)';
                }} onMouseLeave={e => {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}>
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ color: '#fff', fontWeight: 800, fontSize: 16, marginBottom: 24, letterSpacing: '0.05em', textTransform: 'uppercase' }}>Quick Links</h4>
            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[
                { name: 'Home', path: '/#' },
                { name: 'Stats', path: '/#stats' },
                { name: 'Features Preview', path: '/#features' },
                { name: 'About Us', path: '/about#' },
                { name: 'Contact Us', path: '/contact#' }
              ].map(link => (
                <li key={link.name}>
                  <Link smooth to={link.path} style={{
                    color: '#94a3b8', textDecoration: 'none', fontSize: 14, transition: 'color 0.2s'
                  }} onMouseEnter={e => e.currentTarget.style.color = '#fff'} onMouseLeave={e => e.currentTarget.style.color = '#94a3b8'}>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Features */}
          <div>
            <h4 style={{ color: '#fff', fontWeight: 800, fontSize: 16, marginBottom: 24, letterSpacing: '0.05em', textTransform: 'uppercase' }}>Modes</h4>
            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[
                { name: 'Standard Mode', id: 'standard-mode' },
                { name: 'Women Safety', id: 'women-safety' },
                { name: 'Tourist Mode', id: 'tourist-mode' },
                { name: 'Enterprise Suite', id: 'enterprise-suite' }
              ].map(item => (
                <li key={item.name}>
                  <Link smooth to={`/features#${item.id}`} style={{
                    color: '#94a3b8', textDecoration: 'none', fontSize: 14, transition: 'color 0.2s'
                  }} onMouseEnter={e => e.currentTarget.style.color = '#fff'} onMouseLeave={e => e.currentTarget.style.color = '#94a3b8'}>
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 style={{ color: '#fff', fontWeight: 800, fontSize: 16, marginBottom: 24, letterSpacing: '0.05em', textTransform: 'uppercase' }}>Get In Touch</h4>
            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: 16 }}>
              <li style={{ display: 'flex', gap: 12, fontSize: 14 }}>
                <MapPin size={20} color="#0ea5e9" style={{ flexShrink: 0 }} />
                <a href="https://www.google.com/maps/search/?api=1&query=Ascension+Saint+Joseph+-+Chicago+Emergency+Room+2900+N+Lake+Shore+Dr+Chicago+IL+60657" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'none' }}>
                  Ascension Saint Joseph - Chicago Emergency Room, 2900 N Lake Shore Dr, Chicago, IL 60657
                </a>
              </li>
              <li style={{ display: 'flex', gap: 12, fontSize: 14 }}>
                <Phone size={20} color="#0ea5e9" style={{ flexShrink: 0 }} />
                <a href="tel:3127466000" style={{ color: 'inherit', textDecoration: 'none' }}>(312) 746-6000</a>
              </li>
              <li style={{ display: 'flex', gap: 12, fontSize: 14 }}>
                <Mail size={20} color="#0ea5e9" style={{ flexShrink: 0 }} />
                <a href="mailto:CLEARPATH@chicagopolice.org" style={{ color: 'inherit', textDecoration: 'none' }}>CLEARPATH@chicagopolice.org</a>
              </li>
            </ul>
          </div>
        </div>

        <div style={{
          paddingTop: 32, borderTop: '1px solid rgba(255,255,255,0.05)',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16
        }}>
          <p style={{ fontSize: 13 }}>© 2026 SafeGuard Pro AI. All rights reserved.</p>
          <div style={{ display: 'flex', gap: 24, fontSize: 13 }}>
            <a href="#" style={{ color: '#94a3b8', textDecoration: 'none' }}>Privacy Policy</a>
            <a href="#" style={{ color: '#94a3b8', textDecoration: 'none' }}>Terms of Service</a>
            <a href="#" style={{ color: '#94a3b8', textDecoration: 'none' }}>Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default PublicFooter;
