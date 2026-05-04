import React from 'react';
import PublicNavbar from '../components/layout/PublicNavbar';
import PublicFooter from '../components/layout/PublicFooter';
import { 
  Navigation, ShieldAlert, MapPin, BarChart3, Mic, Bell, Users, 
  Search, Activity, Lock, Target, BookOpen, CheckCircle, Shield, Clock 
} from 'lucide-react';
import { motion } from 'framer-motion';

const FeaturesPage: React.FC = () => {
  const modes = [
    {
      title: 'Standard Mode',
      color: '#0ea5e9',
      bg: '#e0f2fe',
      icon: <Navigation size={32} />,
      desc: 'Our baseline safety intelligence providing real-time heatmaps and risk scores for everyday urban navigation.',
      features: ['Real-time Risk Map', 'Predictive Scoring', 'Safe Route Planner', 'Historical Heatmaps']
    },
    {
      title: 'Women Safety',
      color: '#ec4899',
      bg: '#fce7f3',
      icon: <ShieldAlert size={32} />,
      desc: 'Specialized tools including voice-activated SOS and panic strobes designed for targeted personal protection.',
      features: ['Panic Siren Strobe', 'Voice Activated SOS', 'Safe Haven Routing', 'Instant Location Share']
    },
    {
      title: 'Tourist Mode',
      color: '#10b981',
      bg: '#dcfce7',
      icon: <MapPin size={32} />,
      desc: 'Helping travelers navigate unfamiliar cities with verified safe zones and emergency local directories.',
      features: ['Emergency Directory', 'Verified Safe Zones', 'Local Hazard Alerts', 'Offline Safe Areas']
    },
    {
      title: 'Enterprise Suite',
      color: '#f59e0b',
      bg: '#fef3c7',
      icon: <BarChart3 size={32} />,
      desc: 'Advanced geospatial analytics and fleet tracking for organizations managing field assets and mobile teams.',
      features: ['Fleet Management', 'Shift Optimization', 'Asset Valuation', 'Crowdsource Hazards']
    }
  ];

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
          <h1 style={{ fontSize: 'clamp(36px, 5vw, 60px)', fontWeight: 900, color: '#0f172a', marginBottom: 24, letterSpacing: '-0.02em' }}>Explore Our Safety Ecosystem</h1>
          <p style={{ fontSize: 20, color: '#64748b', maxWidth: 700, margin: '0 auto' }}>
            From personal protection to enterprise-grade security, explore the tools that keep you safe.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section style={{ padding: '100px 40px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 64, alignItems: 'center' }}>
          <div>
            <h2 style={{ fontSize: 36, fontWeight: 900, marginBottom: 24, color: '#0f172a' }}>Our Mission</h2>
            <p style={{ fontSize: 18, lineHeight: 1.7, color: '#64748b', marginBottom: 24 }}>
              SafeGuard Pro was born from a simple yet powerful idea: that every individual has the right to feel safe in their environment. By combining historical crime data with cutting-edge machine learning, we provide tools that empower users to make informed decisions about their safety.
            </p>
            <p style={{ fontSize: 18, lineHeight: 1.7, color: '#64748b' }}>
              Whether it's finding the safest route home, protecting field assets, or providing a safety net for vulnerable populations, we are committed to building a safer future for everyone.
            </p>
          </div>
          <div style={{ position: 'relative' }}>
            <div style={{
              background: '#fff', 
              border: '2px solid #0ea5e9',
              borderRadius: 32, padding: 40, color: '#0f172a', boxShadow: '0 20px 60px rgba(14, 165, 233, 0.1)'
            }}>
              <h3 style={{ fontSize: 24, fontWeight: 900, marginBottom: 32 }}>Why Choose Us?</h3>
              {[
                { title: 'Data-Driven', desc: 'Models trained on 172K+ real incidents.', color: '#0ea5e9', bg: '#e0f2fe' },
                { title: 'Real-Time', desc: 'Instant predictions and live monitoring.', color: '#8b5cf6', bg: '#f5f3ff' },
                { title: 'Inclusive', desc: 'Specialized modes for every safety need.', color: '#10b981', bg: '#f0fdf4' },
                { title: 'Secure', desc: 'Your privacy and data are our top priorities.', color: '#f59e0b', bg: '#fffbeb' }
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', gap: 16, marginBottom: 20, padding: 16, background: item.bg, borderRadius: 16, border: `1px solid ${item.color}30` }}>
                  <CheckCircle size={24} color={item.color} style={{ flexShrink: 0 }} />
                  <div>
                    <div style={{ fontWeight: 900, fontSize: 16, color: '#0f172a' }}>{item.title}</div>
                    <div style={{ fontSize: 14, color: '#475569', fontWeight: 500 }}>{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section style={{ padding: '100px 40px', background: '#f1f5f9', borderTop: '1px solid #e2e8f0' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontSize: 36, fontWeight: 900, marginBottom: 48, color: '#0f172a' }}>Powered by Advanced AI</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 24 }}>
            {[
              { icon: <Target size={32} />, title: 'Ensemble Learning', desc: 'Random Forest & XGBoost', color: '#0ea5e9', bg: '#e0f2fe' },
              { icon: <Users size={32} />, title: 'Crowdsourcing', desc: 'Real-time hazard pins', color: '#8b5cf6', bg: '#ede9fe' },
              { icon: <BookOpen size={32} />, title: 'Open Data', desc: 'Chicago Crime Dataset', color: '#10b981', bg: '#dcfce7' },
              { icon: <Shield size={32} />, title: 'Encryption', desc: 'End-to-end security', color: '#f59e0b', bg: '#fef3c7' }
            ].map((tech, i) => (
              <div key={i} style={{ 
                padding: 32, background: tech.bg, border: `2px solid ${tech.color}40`, borderRadius: 24, 
                boxShadow: `0 8px 20px ${tech.color}10`, transition: 'all 0.3s'
              }} onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-8px)'} onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
                <div style={{ color: tech.color, marginBottom: 16, display: 'flex', justifyContent: 'center' }}>{tech.icon}</div>
                <h4 style={{ fontWeight: 900, fontSize: 18, marginBottom: 8, color: '#0f172a' }}>{tech.title}</h4>
                <p style={{ fontSize: 14, color: '#334155', fontWeight: 500 }}>{tech.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Features Grid */}
      <section style={{ padding: '80px 40px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 32 }}>
            {modes.map((mode, i) => (
              <div key={i} id={mode.title.toLowerCase().replace(' ', '-')} style={{
                borderRadius: 32, padding: 40, background: mode.bg, border: `2px solid ${mode.color}40`,
                boxShadow: `0 10px 40px ${mode.color}15`, display: 'flex', flexDirection: 'column',
                transition: 'all 0.3s'
              }} onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-12px)';
                e.currentTarget.style.boxShadow = `0 20px 60px ${mode.color}25`;
              }} onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = `0 10px 40px ${mode.color}15`;
              }}>
                <div style={{
                  width: 72, height: 72, borderRadius: 24, background: mode.color,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', marginBottom: 32,
                  boxShadow: `0 8px 24px ${mode.color}40`
                }}>
                  {mode.icon}
                </div>
                <h3 style={{ fontSize: 28, fontWeight: 900, marginBottom: 16, color: '#0f172a' }}>{mode.title}</h3>
                <p style={{ color: '#334155', lineHeight: 1.7, fontSize: 16, marginBottom: 24, fontWeight: 500 }}>{mode.desc}</p>
                
                <div style={{ marginTop: 'auto' }}>
                  <h4 style={{ fontSize: 14, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#94a3b8', marginBottom: 16 }}>Core Capabilities</h4>
                  <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
                    {mode.features.map((feature, j) => (
                      <li key={j} style={{ display: 'flex', gap: 12, fontSize: 15, color: '#1e293b', fontWeight: 600 }}>
                        <CheckCircle size={16} color={mode.color} style={{ marginTop: 2, flexShrink: 0 }} />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Deep Dive Section */}
      <section style={{ padding: '100px 40px', background: '#f1f5f9' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 64 }}>
            <h2 style={{ fontSize: 36, fontWeight: 900, marginBottom: 16 }}>Intelligence Tools</h2>
            <p style={{ color: '#64748b', fontSize: 18 }}>Deeper insights for advanced safety requirements.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 48 }}>
            {[
              { icon: <Mic />, title: 'Voice Shield Monitoring', desc: 'Uses natural language processing (NLP) to listen for specific distress keywords in the background. If a keyword is detected, an SOS alert is triggered.', color: '#0ea5e9', bg: '#e0f2fe' },
              { icon: <ShieldAlert />, title: 'Predictive Heatmaps', desc: 'Combines historical crime densities with real-time data to generate color-coded risk zones. Visualize high-risk areas at a glance.', color: '#ec4899', bg: '#fce7f3' },
              { icon: <Navigation />, title: 'Safe Path Navigation', desc: 'Unlike standard GPS, our routing algorithm prioritizes lower-risk corridors over shorter distances, optimizing for your safety.', color: '#6366f1', bg: '#e0e7ff' },
              { icon: <Clock />, title: 'Future Risk Forecast', desc: 'Leverages LSTM neural networks to predict crime probability in any location for up to 24 hours in advance.', color: '#10b981', bg: '#dcfce7' }
            ].map((tool, i) => (
              <div key={i} style={{ 
                display: 'flex', gap: 24, background: tool.bg, padding: 32, borderRadius: 32, border: `2px solid ${tool.color}40`,
                boxShadow: `0 10px 30px ${tool.color}10`, transition: 'all 0.3s'
              }} onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-5px)'} onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
                <div style={{ width: 56, height: 56, borderRadius: 16, background: tool.color, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', flexShrink: 0, boxShadow: `0 8px 16px ${tool.color}30` }}>
                  {tool.icon}
                </div>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 900, color: tool.color, textTransform: 'uppercase', marginBottom: 4, letterSpacing: '0.05em' }}>AI TOOLKIT</div>
                  <h4 style={{ fontSize: 20, fontWeight: 900, marginBottom: 8, color: '#0f172a' }}>{tool.title}</h4>
                  <p style={{ color: '#334155', fontSize: 15, lineHeight: 1.6, fontWeight: 500 }}>{tool.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
};

export default FeaturesPage;
