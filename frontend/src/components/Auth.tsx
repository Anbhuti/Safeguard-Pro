import React, { useState } from 'react';
import { api } from '../api';
import type { User } from '../api';
import { toast } from 'react-hot-toast';
import { Shield, Mail, User as UserIcon, Lock, ArrowRight, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

interface Props {
  onLogin: (user: User) => void;
  defaultStep?: 'login' | 'signup' | 'verify';
}

const Auth: React.FC<Props> = ({ onLogin, defaultStep = 'login' }) => {
  const [step, setStep] = useState<'login' | 'signup' | 'verify'>(defaultStep);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password) {
      toast.error('Please fill in all fields');
      return;
    }
    setLoading(true);
    try {
      await api.signup(name, email, password);
      toast.success('Verification code sent to ' + email);
      setStep('verify');
    } catch (err: any) {
      toast.error(err.message || 'Failed to sign up');
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!otp) {
      toast.error('Please enter the verification code');
      return;
    }
    setLoading(true);
    try {
      const res = await api.verifyOTP(email, otp);
      if (res.status === 'verified') {
        toast.success('Secure session established!');
        onLogin(res.user);
      } else {
        toast.error('Invalid verification code');
      }
    } catch (err: any) {
      toast.error(err.message || 'Verification failed');
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error('Please enter both email and password');
      return;
    }
    setLoading(true);
    try {
      const res = await api.login(email, password);
      if (res.status === 'success') {
        toast.success('Welcome back!');
        onLogin(res.user);
      }
    } catch (err: any) {
      toast.error(err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #f8fafc 0%, #e0f2fe 100%)',
      padding: '20px',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Decorative Orbs */}
      <div style={{ position: 'absolute', top: '-10%', right: '-5%', width: 500, height: 500, borderRadius: '50%', background: 'rgba(14, 165, 233, 0.05)', filter: 'blur(80px)' }} />
      <div style={{ position: 'absolute', bottom: '-10%', left: '-5%', width: 400, height: 400, borderRadius: '50%', background: 'rgba(99, 102, 241, 0.05)', filter: 'blur(80px)' }} />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{
          width: '100%',
          maxWidth: '460px',
          background: '#ffffff',
          borderRadius: '40px',
          padding: '48px',
          boxShadow: '0 30px 60px rgba(14, 165, 233, 0.12)',
          border: '3px solid #0ea5e9',
          position: 'relative',
          zIndex: 1
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <div style={{
            width: '72px',
            height: '72px',
            background: 'linear-gradient(135deg, #0ea5e9, #6366f1)',
            borderRadius: '20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 24px',
            boxShadow: '0 12px 24px rgba(14, 165, 233, 0.3)'
          }}>
            <Shield size={36} color="#fff" />
          </div>
          <h1 style={{ fontSize: '32px', fontWeight: 900, marginBottom: '12px', color: '#0f172a', letterSpacing: '-0.02em' }}>SafeGuard Pro</h1>
          <p style={{ color: '#64748b', fontSize: '16px', lineHeight: 1.5 }}>
            {step === 'signup' ? 'Create your secure profile to get started' : step === 'login' ? 'Enter your credentials to access your session' : 'Verify your email to activate protection'}
          </p>
        </div>

        {step === 'login' ? (
          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ position: 'relative' }}>
              <Mail size={20} color="#0ea5e9" style={{ position: 'absolute', top: '16px', left: '16px' }} />
              <input type="email" placeholder="Email Address" value={email} onChange={e => setEmail(e.target.value)} style={{ width: '100%', padding: '16px 16px 16px 52px', color: '#0f172a', background: '#f0f9ff', border: '2px solid #e2e8f0', borderRadius: '16px', fontSize: '15px', fontWeight: 600, outline: 'none' }} />
            </div>
            <div style={{ position: 'relative' }}>
              <Lock size={20} color="#0ea5e9" style={{ position: 'absolute', top: '16px', left: '16px' }} />
              <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} style={{ width: '100%', padding: '16px 16px 16px 52px', color: '#0f172a', background: '#f0f9ff', border: '2px solid #e2e8f0', borderRadius: '16px', fontSize: '15px', fontWeight: 600, outline: 'none' }} />
            </div>
            <button type="submit" className="btn-primary" disabled={loading} style={{ padding: '18px', fontSize: '16px', fontWeight: 800, marginTop: '8px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', borderRadius: '14px', background: 'linear-gradient(135deg, #0ea5e9, #6366f1)', border: 'none', color: '#fff', cursor: 'pointer', boxShadow: '0 10px 20px rgba(14, 165, 233, 0.2)' }}>
              {loading ? 'Authenticating...' : <>Login Securely <ArrowRight size={20} /></>}
            </button>
            <div style={{ textAlign: 'center', marginTop: '20px' }}>
              <span style={{ color: '#64748b', fontSize: '15px' }}>Don't have an account? </span>
              <button type="button" onClick={() => setStep('signup')} style={{ background: 'none', border: 'none', color: '#0ea5e9', fontSize: '15px', fontWeight: 700, cursor: 'pointer', padding: 0 }}>Create Account</button>
            </div>
          </form>
        ) : step === 'signup' ? (
          <form onSubmit={handleSignup} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ position: 'relative' }}>
              <UserIcon size={20} color="#0ea5e9" style={{ position: 'absolute', top: '16px', left: '16px' }} />
              <input
                type="text"
                placeholder="Full Name"
                value={name}
                onChange={e => setName(e.target.value)}
                style={{ width: '100%', padding: '16px 16px 16px 52px', color: '#0f172a', background: '#f0f9ff', border: '2px solid #e2e8f0', borderRadius: '16px', fontSize: '15px', fontWeight: 600, outline: 'none' }}
              />
            </div>
            <div style={{ position: 'relative' }}>
              <Mail size={20} color="#0ea5e9" style={{ position: 'absolute', top: '16px', left: '16px' }} />
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={e => setEmail(e.target.value)}
                style={{ width: '100%', padding: '16px 16px 16px 52px', color: '#0f172a', background: '#f0f9ff', border: '2px solid #e2e8f0', borderRadius: '16px', fontSize: '15px', fontWeight: 600, outline: 'none' }}
              />
            </div>
            <div style={{ position: 'relative' }}>
              <Lock size={20} color="#0ea5e9" style={{ position: 'absolute', top: '16px', left: '16px' }} />
              <input
                type="password"
                placeholder="Create Password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                style={{ width: '100%', padding: '16px 16px 16px 52px', color: '#0f172a', background: '#f0f9ff', border: '2px solid #e2e8f0', borderRadius: '16px', fontSize: '15px', fontWeight: 600, outline: 'none' }}
              />
            </div>
            <button
              type="submit"
              className="btn-primary"
              disabled={loading}
              style={{ padding: '18px', fontSize: '16px', fontWeight: 800, marginTop: '8px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', borderRadius: '14px', background: 'linear-gradient(135deg, #0ea5e9, #6366f1)', border: 'none', color: '#fff', cursor: 'pointer', boxShadow: '0 10px 20px rgba(14, 165, 233, 0.2)' }}
            >
              {loading ? 'Processing...' : (
                <>Join SafeGuard Pro <ArrowRight size={20} /></>
              )}
            </button>
            <div style={{ textAlign: 'center', marginTop: '20px' }}>
              <span style={{ color: '#64748b', fontSize: '15px' }}>Already have an account? </span>
              <button type="button" onClick={() => setStep('login')} style={{ background: 'none', border: 'none', color: '#0ea5e9', fontSize: '15px', fontWeight: 700, cursor: 'pointer', padding: 0 }}>Log In</button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleVerify} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ padding: '20px', background: 'rgba(14, 165, 233, 0.05)', borderRadius: '16px', border: '1px solid rgba(14, 165, 233, 0.1)', marginBottom: '8px' }}>
              <div style={{ fontSize: '14px', color: '#64748b', marginBottom: '4px' }}>Code sent to:</div>
              <div style={{ fontWeight: 700, color: '#0ea5e9', fontSize: '16px' }}>{email}</div>
            </div>
            <div style={{ position: 'relative' }}>
              <Lock size={20} color="#94a3b8" style={{ position: 'absolute', top: '16px', left: '16px' }} />
              <input
                type="text"
                placeholder="6-Digit OTP"
                value={otp}
                onChange={e => setOtp(e.target.value)}
                style={{ width: '100%', padding: '16px 16px 16px 52px', color: '#0f172a', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '14px', fontSize: '20px', fontWeight: 800, letterSpacing: '8px', textAlign: 'center' }}
              />
            </div>
            <button
              type="submit"
              className="btn-primary"
              disabled={loading}
              style={{ padding: '18px', fontSize: '16px', fontWeight: 800, marginTop: '8px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', borderRadius: '14px', background: 'linear-gradient(135deg, #0ea5e9, #6366f1)', border: 'none', color: '#fff', cursor: 'pointer', boxShadow: '0 10px 20px rgba(14, 165, 233, 0.2)' }}
            >
              {loading ? 'Verifying...' : (
                <>Verify & Activate <ShieldCheck size={20} /></>
              )}
            </button>
            <button
              type="button"
              onClick={() => setStep('signup')}
              style={{ background: 'none', border: 'none', color: '#64748b', fontSize: '14px', fontWeight: 600, cursor: 'pointer', marginTop: '8px' }}
            >
              ← Back to Signup
            </button>
          </form>
        )}
      </motion.div>
    </div>
  );
};

export default Auth;
