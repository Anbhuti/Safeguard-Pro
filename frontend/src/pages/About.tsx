import React from 'react';
import PublicNavbar from '../components/layout/PublicNavbar';
import PublicFooter from '../components/layout/PublicFooter';
import { Shield, Target, Users, BookOpen, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
  return (
    <div style={{ background: '#f8fafc', minHeight: '100vh', color: '#0f172a' }}>
      <PublicNavbar />

      {/* Hero Section */}
      <section style={{
        padding: '160px 40px 100px', 
        backgroundImage: 'linear-gradient(to bottom, rgba(248, 250, 252, 0.85), rgba(248, 250, 252, 1)), url(/about_safety_tech.png)',
        backgroundSize: 'cover', backgroundPosition: 'center',
        textAlign: 'center', position: 'relative', overflow: 'hidden',
        borderBottom: '1px solid #e2e8f0'
      }}>
        <div style={{ position: 'relative', zIndex: 1 }}>
          <h1 style={{ fontSize: 'clamp(36px, 5vw, 60px)', fontWeight: 900, color: '#0f172a', marginBottom: 24, letterSpacing: '-0.02em' }}>The Vision Behind <br /><span style={{ color: '#0ea5e9' }}>SafeGuard Pro</span></h1>
          <p style={{ fontSize: 20, color: '#64748b', maxWidth: 800, margin: '0 auto', lineHeight: 1.6 }}>
            Bridging the gap between raw city data and personal safety through the power of predictive artificial intelligence.
          </p>
        </div>
      </section>

      {/* Section 1: The Problem */}
      <section style={{ padding: '100px 40px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: 80, alignItems: 'center' }}>
          <div>
            <div style={{ color: '#0ea5e9', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', fontSize: 14, marginBottom: 12 }}>The Challenge</div>
            <h2 style={{ fontSize: 36, fontWeight: 900, marginBottom: 24, color: '#0f172a' }}>Rising Urban Complexity</h2>
            <p style={{ fontSize: 18, lineHeight: 1.8, color: '#64748b', marginBottom: 24 }}>
              As cities grow, so does the difficulty of maintaining public safety. Traditional policing is often reactive—responding after an incident has occurred. SafeGuard Pro was built to solve this by identifying high-risk patterns before they escalate, allowing for proactive intervention.
            </p>
            <p style={{ fontSize: 18, lineHeight: 1.8, color: '#64748b' }}>
              Our project aims to reduce emergency response times by 30% through localized risk forecasting and optimized patrol routing.
            </p>
          </div>
          <div style={{ position: 'relative' }}>
            <img 
              src="/ai_threat_detection_ui.png" 
              alt="AI Threat Detection UI" 
              style={{ width: '100%', borderRadius: 32, boxShadow: '0 20px 60px rgba(0,0,0,0.1)', border: '1px solid #e2e8f0' }} 
            />
          </div>
        </div>
      </section>

      {/* Section 2: Data Intelligence */}
      <section style={{ padding: '100px 40px', background: '#f1f5f9' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: 80, alignItems: 'center' }}>
          <div style={{ order: 2 }}>
            <div style={{ color: '#0ea5e9', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', fontSize: 14, marginBottom: 12 }}>The Solution</div>
            <h2 style={{ fontSize: 36, fontWeight: 900, marginBottom: 24, color: '#0f172a' }}>Why We Built This</h2>
            <p style={{ fontSize: 18, lineHeight: 1.8, color: '#64748b', marginBottom: 24 }}>
              We leveraged over <strong>172,000 processed crime records</strong> from the Chicago Data Portal (2001-2017) to train our core AI. This isn't just a map; it's a living intelligence system that understands how variables like time of day, weather, and specific community areas impact the probability of safety incidents.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
              {[
                { label: 'Dataset', val: 'Chicago 2001-17', color: '#0ea5e9', bg: '#e0f2fe' },
                { label: 'Models', val: 'XGBoost & RF', color: '#8b5cf6', bg: '#ede9fe' },
                { label: 'Prediction', val: 'Localized Scores', color: '#10b981', bg: '#dcfce7' },
                { label: 'Safety', val: 'SOS Triggers', color: '#f59e0b', bg: '#fef3c7' }
              ].map((m, i) => (
                <div key={i} style={{ 
                  background: m.bg, padding: 24, borderRadius: 20, border: `2px solid ${m.color}40`,
                  boxShadow: `0 4px 12px ${m.color}10`
                }}>
                  <div style={{ fontSize: 12, fontWeight: 900, color: m.color, textTransform: 'uppercase', marginBottom: 4 }}>{m.label}</div>
                  <div style={{ fontSize: 18, fontWeight: 900, color: '#0f172a' }}>{m.val}</div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ position: 'relative', order: 1 }}>
            <img 
              src="/crime_data_analysis.png" 
              alt="Crime Data Analysis" 
              style={{ width: '100%', borderRadius: 32, boxShadow: '0 20px 60px rgba(0,0,0,0.1)', border: '1px solid #e2e8f0' }} 
            />
          </div>
        </div>
      </section>

      {/* Section 3: Law Enforcement Synergy */}
      <section style={{ padding: '100px 40px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: 80, alignItems: 'center' }}>
          <div>
            <div style={{ color: '#0ea5e9', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', fontSize: 14, marginBottom: 12 }}>The Partnership</div>
            <h2 style={{ fontSize: 36, fontWeight: 900, marginBottom: 24, color: '#0f172a' }}>Modern Policing Technology</h2>
            <p style={{ fontSize: 18, lineHeight: 1.8, color: '#64748b', marginBottom: 24 }}>
              By providing law enforcement with real-time heatmaps and predictive trends, we enable agencies to allocate their limited resources more effectively. This synergy between AI and human expertise ensures that safety teams are in the right place at the right time.
            </p>
            <p style={{ fontSize: 18, lineHeight: 1.8, color: '#64748b' }}>
              Our technology supports patrol optimization, helping officers maintain high-visibility presence in predicted hazard zones.
            </p>
          </div>
          <div style={{ position: 'relative' }}>
            <img 
              src="/law_enforcement_collaboration.png" 
              alt="Law Enforcement Technology" 
              style={{ width: '100%', borderRadius: 32, boxShadow: '0 20px 60px rgba(0,0,0,0.1)', border: '1px solid #e2e8f0' }} 
            />
          </div>
        </div>
      </section>

      {/* Section 4: Public Safety Network */}
      <section style={{ padding: '100px 40px', background: '#0f172a', color: '#fff' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: 80, alignItems: 'center' }}>
          <div style={{ order: 2 }}>
            <div style={{ color: '#0ea5e9', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', fontSize: 14, marginBottom: 12 }}>The Impact</div>
            <h2 style={{ fontSize: 36, fontWeight: 900, marginBottom: 24, color: '#fff' }}>Empowering the Community</h2>
            <p style={{ fontSize: 18, lineHeight: 1.8, color: '#94a3b8', marginBottom: 24 }}>
              Every citizen deserves a safety net. Whether it's a student walking home late or a tourist exploring a new city, SafeGuard Pro provides the tools to navigate safely. Our Women Safety mode and safe-haven routing are specifically designed for those who feel most vulnerable.
            </p>
            <div style={{ display: 'flex', gap: 24 }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 32, fontWeight: 900, color: '#0ea5e9' }}>30%</div>
                <div style={{ fontSize: 12, color: '#94a3b8' }}>Est. Response Improvement</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 32, fontWeight: 900, color: '#0ea5e9' }}>24/7</div>
                <div style={{ fontSize: 12, color: '#94a3b8' }}>Autonomous Monitoring</div>
              </div>
            </div>
          </div>
          <div style={{ position: 'relative', order: 1 }}>
            <img 
              src="/urban_safety_patrol.png" 
              alt="Urban Safety Patrol" 
              style={{ width: '100%', borderRadius: 32, boxShadow: '0 20px 60px rgba(0,0,0,0.5)', border: '1px solid rgba(14, 165, 233, 0.3)' }} 
            />
          </div>
        </div>
      </section>

      {/* Section 5: The Future Roadmap */}
      <section style={{ padding: '100px 40px', textAlign: 'center' }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <div style={{ color: '#0ea5e9', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', fontSize: 14, marginBottom: 12 }}>The Future</div>
          <h2 style={{ fontSize: 36, fontWeight: 900, marginBottom: 24, color: '#0f172a' }}>Beyond Prediction</h2>
          <p style={{ fontSize: 18, lineHeight: 1.8, color: '#64748b', marginBottom: 48 }}>
            Our roadmap includes integrating real-time emergency dispatch protocols and expanding our models to every major metropolitan area globally. We are committed to an open-intelligence approach where data serves the people.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 32 }}>
            {[
              { title: 'Global Coverage', desc: 'Expanding to 100+ cities by 2027.', color: '#0ea5e9', bg: '#e0f2fe' },
              { title: 'IoT Integration', desc: 'Connecting with smart city streetlights and cameras.', color: '#8b5cf6', bg: '#ede9fe' },
              { title: 'Advanced SHAP', desc: 'Greater transparency in AI decision making.', color: '#10b981', bg: '#dcfce7' }
            ].map((f, i) => (
              <div key={i} style={{ 
                padding: 32, background: f.bg, borderRadius: 24, border: `2px solid ${f.color}40`, 
                boxShadow: `0 10px 30px ${f.color}10`, transition: 'all 0.3s'
              }} onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-8px)'} onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
                <h4 style={{ fontWeight: 900, color: '#0f172a', marginBottom: 8, fontSize: 18 }}>{f.title}</h4>
                <p style={{ fontSize: 14, color: '#334155', fontWeight: 500, lineHeight: 1.5 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
};

export default About;
