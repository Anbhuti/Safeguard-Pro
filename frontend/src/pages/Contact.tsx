import React, { useState } from 'react';
import PublicNavbar from '../components/layout/PublicNavbar';
import PublicFooter from '../components/layout/PublicFooter';
import { Mail, Phone, MapPin, Send, MessageSquare } from 'lucide-react';
import { toast } from 'react-hot-toast';

const Contact: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    message: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('http://localhost:8000/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (res.ok) {
        toast.success('Message sent successfully! Admin notified.');
        setFormData({ first_name: '', last_name: '', email: '', message: '' });
      } else {
        toast.error('Failed to send message.');
      }
    } catch (err) {
      toast.error('Connection error.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ background: '#f8fafc', minHeight: '100vh', color: '#0f172a' }}>
      <PublicNavbar />

      {/* Header */}
      <section style={{
        padding: '160px 40px 100px', background: 'linear-gradient(135deg, #f1f5f9 0%, #fff 100%)',
        textAlign: 'center', position: 'relative', overflow: 'hidden',
        borderBottom: '1px solid #e2e8f0'
      }}>
        <div style={{ position: 'absolute', top: '-20%', left: '-10%', width: 500, height: 500, borderRadius: '50%', background: 'rgba(14, 165, 233, 0.05)', filter: 'blur(100px)' }} />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <h1 style={{ fontSize: 'clamp(36px, 5vw, 60px)', fontWeight: 900, color: '#0f172a', marginBottom: 24, letterSpacing: '-0.02em' }}>Get in Touch</h1>
          <p style={{ fontSize: 20, color: '#64748b', maxWidth: 700, margin: '0 auto' }}>
            Have questions or want to learn more about our enterprise solutions? We'd love to hear from you.
          </p>
        </div>
      </section>

      {/* Content */}
      <section style={{ padding: '100px 40px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 64 }}>
          {/* Contact Info */}
          <div>
            <h2 style={{ fontSize: 32, fontWeight: 900, marginBottom: 32, color: '#0f172a' }}>Contact Information</h2>
            <p style={{ color: '#64748b', fontSize: 16, lineHeight: 1.7, marginBottom: 40 }}>
              Fill out the form and our team will get back to you within 24 hours. For urgent support, please use the dashboard help center.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              {[
                { icon: <Phone size={24} />, label: 'Phone', value: '(312) 746-6000', href: 'tel:3127466000', color: '#0ea5e9', bg: '#e0f2fe' },
                { icon: <Mail size={24} />, label: 'Email', value: 'CLEARPATH@chicagopolice.org', href: 'mailto:CLEARPATH@chicagopolice.org', color: '#8b5cf6', bg: '#ede9fe' },
                { icon: <MapPin size={24} />, label: 'Office', value: 'Ascension Saint Joseph - Chicago Emergency Room, 2900 N Lake Shore Dr, Chicago, IL 60657', href: 'https://www.google.com/maps/search/?api=1&query=Ascension+Saint+Joseph+-+Chicago+Emergency+Room+2900+N+Lake+Shore+Dr+Chicago+IL+60657', color: '#10b981', bg: '#dcfce7' }
              ].map((item, i) => (
                <div key={i} style={{ 
                  display: 'flex', gap: 24, alignItems: 'center', background: item.bg, padding: 32, borderRadius: 24, 
                  border: `2px solid ${item.color}40`, boxShadow: `0 8px 16px ${item.color}10`,
                  transition: 'all 0.3s'
                }} onMouseEnter={e => e.currentTarget.style.transform = 'translateX(10px)'} onMouseLeave={e => e.currentTarget.style.transform = 'translateX(0)'}>
                  <div style={{ 
                    width: 64, height: 64, borderRadius: 20, background: item.color, 
                    display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', flexShrink: 0,
                    boxShadow: `0 8px 16px ${item.color}30`
                  }}>
                    {item.icon}
                  </div>
                  <div>
                    <div style={{ fontSize: 14, color: item.color, fontWeight: 900, textTransform: 'uppercase', marginBottom: 4, letterSpacing: '0.05em' }}>{item.label}</div>
                    <a href={item.href} target={item.label === 'Office' ? '_blank' : undefined} rel={item.label === 'Office' ? 'noopener noreferrer' : undefined} style={{ fontSize: 18, color: '#0f172a', fontWeight: 900, textDecoration: 'none', lineHeight: 1.4 }}>
                      {item.value}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div style={{ 
            background: '#fff', borderRadius: 40, padding: 48, 
            boxShadow: '0 30px 60px rgba(0,0,0,0.08)', border: '2px solid #0ea5e9' 
          }}>
            <div style={{ marginBottom: 40 }}>
              <h3 style={{ fontSize: 24, fontWeight: 900, color: '#0f172a', marginBottom: 8 }}>Send a Message</h3>
              <p style={{ color: '#64748b', fontWeight: 500 }}>Our safety experts are ready to assist you.</p>
            </div>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <label style={{ fontSize: 14, fontWeight: 700, color: '#64748b' }}>First Name</label>
                  <input
                    required
                    type="text"
                    value={formData.first_name}
                    onChange={e => setFormData({ ...formData, first_name: e.target.value })}
                    placeholder="John"
                    style={{ padding: '14px', borderRadius: 12, background: '#f8fafc', border: '1px solid #e2e8f0', color: '#0f172a', outline: 'none' }}
                  />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <label style={{ fontSize: 14, fontWeight: 700, color: '#64748b' }}>Last Name</label>
                  <input
                    required
                    type="text"
                    value={formData.last_name}
                    onChange={e => setFormData({ ...formData, last_name: e.target.value })}
                    placeholder="Doe"
                    style={{ padding: '14px', borderRadius: 12, background: '#f8fafc', border: '1px solid #e2e8f0', color: '#0f172a', outline: 'none' }}
                  />
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <label style={{ fontSize: 14, fontWeight: 700, color: '#64748b' }}>Email Address</label>
                <input
                  required
                  type="email"
                  value={formData.email}
                  onChange={e => setFormData({ ...formData, email: e.target.value })}
                  placeholder="john@example.com"
                  style={{ padding: '14px', borderRadius: 12, background: '#f8fafc', border: '1px solid #e2e8f0', color: '#0f172a', outline: 'none' }}
                />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <label style={{ fontSize: 14, fontWeight: 700, color: '#64748b' }}>Message</label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={e => setFormData({ ...formData, message: e.target.value })}
                  placeholder="How can we help you?"
                  style={{ padding: '14px', borderRadius: 12, background: '#f8fafc', border: '1px solid #e2e8f0', color: '#0f172a', outline: 'none', resize: 'none' }}
                />
              </div>
              <button disabled={loading} style={{
                background: 'linear-gradient(135deg, #0ea5e9, #6366f1)', color: '#fff',
                padding: '16px', borderRadius: 14, border: 'none', fontWeight: 800, fontSize: 16,
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
                cursor: loading ? 'not-allowed' : 'pointer', opacity: loading ? 0.7 : 1,
                boxShadow: '0 10px 20px rgba(14, 165, 233, 0.2)'
              }}>
                {loading ? 'Sending...' : <>Send Message <Send size={18} /></>}
              </button>
            </form>
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
};

export default Contact;
