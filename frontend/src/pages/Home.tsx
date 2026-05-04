import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Shield, ShieldAlert, MapPin, BarChart3, Navigation, CheckCircle, Clock, Users, Activity, Mic, Database, Target, Zap, Layout, Info } from 'lucide-react';
import PublicNavbar from '../components/layout/PublicNavbar';
import PublicFooter from '../components/layout/PublicFooter';

const Home: React.FC = () => {
  return (
    <div style={{ background: '#f8fafc', minHeight: '100vh', color: '#0f172a' }}>
      <PublicNavbar />

      {/* Hero Section */}
      <section style={{
        minHeight: '100vh', position: 'relative', display: 'flex', alignItems: 'center',
        padding: '0 40px', overflow: 'hidden', background: '#f8fafc'
      }}>
        {/* Background Image */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'url(/hero_main.png)',
          backgroundSize: 'cover', backgroundPosition: 'center',
          filter: 'brightness(0.4) saturate(1.1)'
        }} />
        
        {/* Animated Orbs */}
        <div className="orb" style={{ width: 600, height: 600, top: '-10%', right: '-5%', background: 'rgba(14, 165, 233, 0.1)', filter: 'blur(80px)', animation: 'float-orb 15s infinite' }} />
        <div className="orb" style={{ width: 400, height: 400, bottom: '-5%', left: '10%', background: 'rgba(99, 102, 241, 0.1)', filter: 'blur(80px)', animation: 'float-orb 20s infinite' }} />

        <div style={{ position: 'relative', zIndex: 1, maxWidth: 1200, margin: '0 auto', width: '100%' }}>
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              background: 'rgba(16, 185, 129, 0.15)', border: '1px solid rgba(16, 185, 129, 0.3)',
              borderRadius: 20, padding: '6px 16px', marginBottom: 28
            }}>
              <span className="pulse" style={{ width: 7, height: 7, borderRadius: '50%', background: '#10b981', display: 'inline-block' }} />
              <span style={{ fontSize: 12, fontWeight: 700, color: '#34d399', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                AI Core Active · Real-time Protection
              </span>
            </div>

            <h1 style={{
              fontSize: 'clamp(40px, 8vw, 72px)', fontWeight: 900, lineHeight: 1.1,
              letterSpacing: '-0.04em', color: '#fff', marginBottom: 24, maxWidth: 800
            }}>
              <span style={{ background: 'linear-gradient(to right, #fff, #38bdf8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                Predicting Crime Before
              </span> <br />
              <span style={{ background: 'linear-gradient(to right, #38bdf8, #818cf8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                It Happens.
              </span>
            </h1>

            <p style={{ fontSize: 'clamp(16px, 2vw, 20px)', color: '#cbd5e1', lineHeight: 1.6, maxWidth: 600, marginBottom: 40, textShadow: '0 2px 4px rgba(0,0,0,0.3)' }}>
              Leveraging advanced machine learning and 172K+ real-world data points to provide proactive safety intelligence for individuals and enterprises.
            </p>

            <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
              <Link to="/signup" style={{
                background: 'linear-gradient(135deg, #0ea5e9, #6366f1)',
                color: '#fff', fontWeight: 800, fontSize: 16, textDecoration: 'none',
                padding: '16px 36px', borderRadius: 14, display: 'flex', alignItems: 'center', gap: 10,
                boxShadow: '0 8px 24px rgba(14, 165, 233, 0.3)'
              }}>
                Get Started Free <ArrowRight size={20} />
              </Link>
              <Link to="/about" style={{
                background: '#fff', 
                color: '#0f172a', fontWeight: 700, fontSize: 16, textDecoration: 'none',
                padding: '16px 36px', borderRadius: 14, border: '1px solid #e2e8f0',
                boxShadow: '0 4px 12px rgba(0,0,0,0.05)'
              }}>
                Learn More
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section id="stats" style={{ padding: '100px 40px', background: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 60 }}>
            <h2 style={{ fontSize: 32, fontWeight: 900, color: '#0f172a', marginBottom: 16 }}>Intelligence by the Numbers</h2>
            <p style={{ color: '#64748b', fontSize: 18 }}>Our platform is powered by massive datasets and precise machine learning models.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 24 }}>
            {[
              { val: '172,431', label: 'Incidents Analyzed', color: '#0ea5e9', bg: '#e0f2fe', icon: <Database size={24}/>, info: 'Real crime records from Chicago (2001-2017). This large history helps our AI recognize long-term safety patterns.' },
              { val: '99.2%', label: 'AI Accuracy', color: '#10b981', bg: '#dcfce7', icon: <Target size={24}/>, info: 'How often our AI correctly identifies safe vs. risky areas. A higher score means more reliable safety guidance for you.' },
              { val: '15ms', label: 'Response Time', color: '#6366f1', bg: '#e0e7ff', icon: <Zap size={24}/>, info: 'The split-second it takes for our system to calculate a safety score after you click a location on the map.' },
              { val: '77', label: 'Chicago Areas', color: '#f59e0b', bg: '#fef3c7', icon: <Layout size={24}/>, info: 'We monitor every single neighborhood in Chicago to ensure no community is left without safety intelligence.' }
            ].map((stat, i) => (
              <div key={i} style={{ 
                background: stat.bg, padding: 40, borderRadius: 32, border: `2px solid ${stat.color}50`, textAlign: 'center', 
                boxShadow: `0 10px 30px ${stat.color}15`, transition: 'all 0.3s'
              }} onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-12px)';
                e.currentTarget.style.boxShadow = `0 20px 40px ${stat.color}25`;
              }} onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = `0 10px 30px ${stat.color}15`;
              }}>
                <div style={{ width: 64, height: 64, borderRadius: 20, background: stat.color, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px', boxShadow: `0 8px 16px ${stat.color}40` }}>
                  {stat.icon}
                </div>
                <div style={{ fontSize: 44, fontWeight: 900, color: '#0f172a', marginBottom: 4 }}>{stat.val}</div>
                <div style={{ fontSize: 14, fontWeight: 900, color: stat.color, textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: 16 }}>{stat.label}</div>
                <p style={{ fontSize: 14, color: '#334155', lineHeight: 1.6, fontWeight: 500 }}>{stat.info}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Methodology Section */}
      <section style={{ padding: '80px 40px', background: '#f1f5f9' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 64, alignItems: 'center' }}>
            <div>
              <h2 style={{ fontSize: 32, fontWeight: 900, marginBottom: 24, color: '#0f172a' }}>How It Works: Data to Intelligence</h2>
              <p style={{ color: '#64748b', fontSize: 16, lineHeight: 1.8, marginBottom: 24 }}>
                Our intelligence pipeline transforms raw city data into actionable safety insights through a three-stage AI process:
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                {[
                  { title: 'Data Ingestion', desc: 'Continuous syncing with city open-data portals to track historical records from 2001-2017.', color: '#0ea5e9', bg: '#e0f2fe' },
                  { title: 'Pattern Recognition', desc: 'AI analyzes temporal (time/day) and geospatial (location) clusters to identify risk shifts.', color: '#8b5cf6', bg: '#ede9fe' },
                  { title: 'Live Prediction', desc: 'Ensemble models (Random Forest + XGBoost) generate a localized risk score in milliseconds.', color: '#10b981', bg: '#dcfce7' }
                ].map((step, i) => (
                  <div key={i} style={{ 
                    display: 'flex', gap: 20, padding: 24, background: step.bg, borderRadius: 24, border: `2px solid ${step.color}40`,
                    transition: 'all 0.2s', boxShadow: `0 4px 12px ${step.color}10`
                  }} onMouseEnter={e => {
                    e.currentTarget.style.transform = 'translateX(12px)';
                    e.currentTarget.style.boxShadow = `0 8px 24px ${step.color}20`;
                  }} onMouseLeave={e => {
                    e.currentTarget.style.transform = 'translateX(0)';
                    e.currentTarget.style.boxShadow = `0 4px 12px ${step.color}10`;
                  }}>
                    <div style={{ width: 56, height: 56, borderRadius: 16, background: step.color, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, flexShrink: 0, fontSize: 24, boxShadow: `0 8px 16px ${step.color}30` }}>{i + 1}</div>
                    <div>
                      <h4 style={{ fontWeight: 900, color: '#0f172a', marginBottom: 6, fontSize: 20 }}>{step.title}</h4>
                      <p style={{ fontSize: 15, color: '#334155', lineHeight: 1.5, fontWeight: 500 }}>{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ background: '#fff', borderRadius: 32, padding: 40, border: '1px solid #e2e8f0', boxShadow: '0 20px 40px rgba(0,0,0,0.03)' }}>
              <div style={{ marginBottom: 32 }}>
                <h3 style={{ fontSize: 20, fontWeight: 800, color: '#0f172a', marginBottom: 8 }}>Model Performance</h3>
                <p style={{ fontSize: 14, color: '#64748b' }}>Verified metrics against independent test datasets.</p>
              </div>
              {[
                { label: 'AUC-ROC Score', val: '99.2%', color: '#10b981' },
                { label: 'Precision (Violent Crime)', val: '98.5%', color: '#0ea5e9' },
                { label: 'Recall (Property Crime)', val: '97.8%', color: '#6366f1' }
              ].map((m, i) => (
                <div key={i} style={{ marginBottom: 20 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                    <span style={{ fontSize: 14, fontWeight: 600, color: '#64748b' }}>{m.label}</span>
                    <span style={{ fontSize: 14, fontWeight: 800, color: m.color }}>{m.val}</span>
                  </div>
                  <div style={{ height: 8, background: '#f1f5f9', borderRadius: 4, overflow: 'hidden' }}>
                    <div style={{ width: m.val, height: '100%', background: m.color }} />
                  </div>
                </div>
              ))}
              <p style={{ fontSize: 12, color: '#94a3b8', marginTop: 24, fontStyle: 'italic' }}>
                *Calculated using standardized ML validation techniques (80/20 train-test split).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Preview */}
      <section id="features" style={{ padding: '100px 40px', background: '#f8fafc' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 64 }}>
            <h2 style={{ fontSize: 40, fontWeight: 900, marginBottom: 16, color: '#0f172a' }}>Smart Solutions for Real Safety</h2>
            <p style={{ color: '#64748b', fontSize: 18, maxWidth: 600, margin: '0 auto' }}>Explore our specialized tools designed to keep you and your team protected in any environment.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 32 }}>
            {[
              { icon: <Navigation size={24} />, title: 'Safe Routing', desc: 'Find the lowest-risk path to your destination using historical crime heatmaps.', color: '#0ea5e9', bg: '#e0f2fe' },
              { icon: <Mic size={24} />, title: 'Voice Shield', desc: 'AI keyword detection that automatically alerts contacts during emergencies.', color: '#ec4899', bg: '#fce7f3' },
              { icon: <Shield size={24} />, title: 'Prediction Engine', desc: 'Real-time risk scoring for any location based on time, day, and history.', color: '#6366f1', bg: '#e0e7ff' },
              { icon: <Users size={24} />, title: 'Fleet Tracking', desc: 'Enterprise-grade monitoring for assets and field teams with live GPS.', color: '#10b981', bg: '#dcfce7' }
            ].map((f, i) => (
              <div key={i} style={{
                padding: 40, borderRadius: 32, background: f.bg, border: `2px solid ${f.color}40`,
                transition: 'all 0.3s', boxShadow: `0 10px 30px ${f.color}10`
              }} onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-12px)';
                e.currentTarget.style.boxShadow = `0 20px 40px ${f.color}20`;
              }} onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = `0 10px 30px ${f.color}10`;
              }}>
                <div style={{
                  width: 64, height: 64, borderRadius: 20, background: f.color,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', marginBottom: 24,
                  boxShadow: `0 8px 16px ${f.color}30`
                }}>
                  {f.icon}
                </div>
                <h3 style={{ fontSize: 22, fontWeight: 900, marginBottom: 12, color: '#0f172a' }}>{f.title}</h3>
                <p style={{ color: '#334155', lineHeight: 1.6, fontSize: 16, fontWeight: 500 }}>{f.desc}</p>
              </div>
            ))}
          </div>
          
          <div style={{ textAlign: 'center', marginTop: 60 }}>
            <Link to="/features" style={{
              display: 'inline-flex', alignItems: 'center', gap: 8, color: '#0ea5e9',
              fontWeight: 700, fontSize: 16, textDecoration: 'none', borderBottom: '2px solid #0ea5e9',
              paddingBottom: 4
            }}>
              View All Features <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{ padding: '100px 40px' }}>
        <div style={{
          maxWidth: 1200, margin: '0 auto', background: 'linear-gradient(135deg, #0ea5e9, #6366f1)',
          borderRadius: 40, padding: '80px 40px', textAlign: 'center', position: 'relative', overflow: 'hidden',
          boxShadow: '0 20px 60px rgba(14, 165, 233, 0.3)'
        }}>
          <div style={{ position: 'absolute', top: '-10%', right: '-5%', width: 300, height: 300, borderRadius: '50%', background: 'rgba(255,255,255,0.1)' }} />
          <h2 style={{ fontSize: 44, fontWeight: 900, color: '#fff', marginBottom: 24, position: 'relative' }}>Ready to Take Control of Your Safety?</h2>
          <p style={{ fontSize: 18, color: 'rgba(255,255,255,0.8)', maxWidth: 600, margin: '0 auto 40px', position: 'relative' }}>
            Join thousands of users who trust SafeGuard Pro for real-time intelligence and proactive protection.
          </p>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap', position: 'relative' }}>
            <Link to="/signup" style={{
              background: '#fff', color: '#0ea5e9', fontWeight: 800, fontSize: 16,
              textDecoration: 'none', padding: '16px 40px', borderRadius: 14, boxShadow: '0 8px 24px rgba(0,0,0,0.1)'
            }}>
              Sign Up Now
            </Link>
            <Link to="/contact" style={{
              background: 'rgba(255,255,255,0.1)', color: '#fff', fontWeight: 700, fontSize: 16,
              textDecoration: 'none', padding: '16px 40px', borderRadius: 14, border: '1px solid rgba(255,255,255,0.3)'
            }}>
              Contact Sales
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" style={{ padding: '100px 40px', background: '#fff' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 60 }}>
            <h2 style={{ fontSize: 40, fontWeight: 900, color: '#0f172a', marginBottom: 16 }}>Expert Guidance</h2>
            <p style={{ color: '#64748b', fontSize: 18 }}>Your most common questions answered by our AI team.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: 20 }}>
            {[
              { q: 'What is SafeGuard Pro?', a: 'SafeGuard Pro is an AI-driven safety platform that uses historical crime data and machine learning to predict potential safety risks in real-time.', color: '#0ea5e9', bg: '#e0f2fe' },
              { q: 'How accurate is the safety prediction?', a: 'Our Random Forest models are trained on over 172,000 historical records from Chicago, achieving a verified AUC-ROC accuracy score of 99.2%.', color: '#10b981', bg: '#dcfce7' },
              { q: 'Is my location data being tracked?', a: 'No. We only use your coordinates to calculate localized risk scores in the moment. We do not store your movement history or personal GPS logs.', color: '#6366f1', bg: '#e0e7ff' },
              { q: 'Can I use this for navigation?', a: 'Yes! Our dual-route engine compares paths to find the "Safe Path" vs "Alert Path," helping you avoid historical crime hotspots.', color: '#f59e0b', bg: '#fef3c7' },
              { q: 'What should I do if a High Risk is predicted?', a: 'The app provides dynamic safety tips (like staying in well-lit areas or hiding valuables) based on the specific type of crime common in that block.', color: '#f43f5e', bg: '#ffe4e6' },
              { q: 'Does it work in every city?', a: 'Currently, the model is fully optimized for Chicago. We are expanding to other major cities by ingesting local open-data portals.', color: '#06b6d4', bg: '#cffafe' },
              { q: 'How often is the data updated?', a: 'The base intelligence is built on a 172K record historical baseline, but the AI scales these risks dynamically based on the current hour and day.', color: '#8b5cf6', bg: '#ede9fe' },
              { q: 'Is the platform free for individual users?', a: 'Yes. Standard Mode and Women Safety features are free. We offer an Enterprise Suite for businesses requiring bulk safety analytics.', color: '#2dd4bf', bg: '#ccfbf1' }
            ].map((item, i) => (
              <div key={i} style={{ 
                background: item.bg, borderRadius: 24, padding: 32, border: `2px solid ${item.color}50`, 
                boxShadow: `0 4px 12px ${item.color}10`, transition: 'all 0.2s'
              }} onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-8px)';
                e.currentTarget.style.boxShadow = `0 12px 24px ${item.color}20`;
              }} onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = `0 4px 12px ${item.color}10`;
              }}>
                <h4 style={{ fontSize: 18, fontWeight: 900, color: '#0f172a', marginBottom: 12, display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                  <span style={{ color: item.color }}>Q.</span> {item.q}
                </h4>
                <p style={{ fontSize: 15, color: '#334155', lineHeight: 1.6, paddingLeft: 32, fontWeight: 500 }}>{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PublicFooter />

      <style>{`
        @keyframes float-orb {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(20px, -20px); }
        }
        .pulse { animation: pulse 2s infinite; }
        @keyframes pulse {
          0% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.7); }
          70% { box-shadow: 0 0 0 10px rgba(16, 185, 129, 0); }
          100% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0); }
        }
      `}</style>
    </div>
  );
};

export default Home;
