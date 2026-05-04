import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { AppMode } from '../types';

interface Props { mode: AppMode; }

const bgImages: Record<AppMode, string> = {
  'Standard Mode':    '/bg_standard.png',
  'Women Safety Mode':'/bg_women.png',
  'Tourist Mode':     '/bg_tourist.png',
  'Enterprise Mode':  '/bg_enterprise.png',
  'System Mode':      '/bg_system.png',
};

const overlayColors: Record<AppMode, string> = {
  'Standard Mode':    'rgba(15, 23, 42, 0.85)',
  'Women Safety Mode':'rgba(15, 23, 42, 0.88)',
  'Tourist Mode':     'rgba(15, 23, 42, 0.85)',
  'Enterprise Mode':  'rgba(15, 23, 42, 0.85)',
  'System Mode':      'rgba(15, 23, 42, 0.90)',
};

const orbs: Record<AppMode, { color: string; color2: string }> = {
  'Standard Mode':    { color:'rgba(14,165,233,0.18)',  color2:'rgba(99,102,241,0.14)'  },
  'Women Safety Mode':{ color:'rgba(236,72,153,0.22)',  color2:'rgba(168,85,247,0.18)'  },
  'Tourist Mode':     { color:'rgba(16,185,129,0.20)',  color2:'rgba(6,182,212,0.16)'   },
  'Enterprise Mode':  { color:'rgba(245,158,11,0.18)',  color2:'rgba(249,115,22,0.14)'  },
  'System Mode':      { color:'rgba(99,102,241,0.15)',  color2:'rgba(14,165,233,0.10)'  },
};

const gridColors: Record<AppMode, string> = {
  'Standard Mode':    'rgba(14,165,233,0.12)',
  'Women Safety Mode':'rgba(236,72,153,0.12)',
  'Tourist Mode':     'rgba(16,185,129,0.12)',
  'Enterprise Mode':  'rgba(245,158,11,0.12)',
  'System Mode':      'rgba(255,255,255,0.08)',
};

const scanColors: Record<AppMode, string> = {
  'Standard Mode':    'rgba(14,165,233,0.35)',
  'Women Safety Mode':'rgba(236,72,153,0.35)',
  'Tourist Mode':     'rgba(16,185,129,0.35)',
  'Enterprise Mode':  'rgba(245,158,11,0.35)',
  'System Mode':      'rgba(255,255,255,0.25)',
};

interface BgProps { mode: AppMode; }

const BgLayer: React.FC<BgProps> = ({ mode }) => {
  const orb = orbs[mode];
  const gridC = gridColors[mode];
  const scanC = scanColors[mode];

  return (
    <div style={{ position:'fixed', inset:0, zIndex:0, overflow:'hidden' }}>

      {/* ── Photo Layer ── */}
      <div style={{
        position:'absolute', inset:0,
        backgroundImage: `url(${bgImages[mode]})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        filter: 'blur(0px) brightness(0.85) saturate(1.1)',
        transform: 'scale(1.04)',
        transition: 'background-image 0.8s ease',
      }}/>

      {/* ── Dark colour overlay so text stays readable ── */}
      <div style={{ position:'absolute', inset:0, background: overlayColors[mode] }}/>

      {/* ── Subtle moving grid ── */}
      <div style={{
        position:'absolute', inset:0, opacity:0.06,
        backgroundImage: `linear-gradient(${gridC} 1px, transparent 1px), linear-gradient(90deg, ${gridC} 1px, transparent 1px)`,
        backgroundSize: '60px 60px',
        animation: 'grid-drift 25s linear infinite',
      }}/>

      {/* ── Floating orbs ── */}
      <div className="orb" style={{ width:600, height:600, top:'-18%', left:'-12%', background: orb.color, animationDuration:'15s' }}/>
      <div className="orb" style={{ width:450, height:450, bottom:'-14%', right:'-10%', background: orb.color2, animationDelay:'-6s', animationDuration:'19s' }}/>
      <div className="orb" style={{ width:280, height:280, top:'35%', right:'18%', background: orb.color, animationDelay:'-10s', animationDuration:'12s' }}/>

      {/* ── Scan line ── */}
      <motion.div
        animate={{ y: ['0%','100%'] }}
        transition={{ duration: 9, repeat: Infinity, ease:'linear' }}
        style={{ position:'absolute', left:0, right:0, height:2, background:`linear-gradient(to right, transparent, ${scanC}, transparent)`, pointerEvents:'none' }}
      />

      {/* ── Mode-specific SVG decorations ── */}
      {mode === 'Standard Mode' && (
        <>
          <svg style={{ position:'absolute', inset:0, width:'100%', height:'100%', opacity:0.04 }}>
            <defs><pattern id="hex-std" width="56" height="100" patternUnits="userSpaceOnUse">
              <path d="M28 0 L56 14 L56 42 L28 56 L0 42 L0 14 Z" fill="none" stroke="#0ea5e9" strokeWidth="1"/>
            </pattern></defs>
            <rect width="100%" height="100%" fill="url(#hex-std)"/>
          </svg>
          <svg style={{ position:'absolute', top:'10%', right:'4%', opacity:0.15 }} width="130" height="130" viewBox="0 0 130 130">
            <circle cx="65" cy="65" r="55" fill="none" stroke="#0ea5e9" strokeWidth="1" strokeDasharray="8 4"/>
            <circle cx="65" cy="65" r="38" fill="none" stroke="#6366f1" strokeWidth="1" strokeDasharray="4 8"/>
            <circle cx="65" cy="65" r="7" fill="#0ea5e9" opacity="0.8"/>
            <motion.circle cx="65" cy="65" r="22" fill="none" stroke="#0ea5e9" strokeWidth="1.5" strokeDasharray="10 6"
              animate={{ rotate: 360 }} transition={{ duration:8, repeat:Infinity, ease:'linear' }}
              style={{ transformOrigin:'65px 65px' }}/>
          </svg>
        </>
      )}

      {mode === 'Women Safety Mode' && (
        <>
          <svg style={{ position:'absolute', top:'8%', right:'4%', opacity:0.12 }} width="180" height="180" viewBox="0 0 24 24" fill="rgba(236,72,153,0.3)" stroke="#ec4899" strokeWidth="0.5">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
          </svg>
          <svg style={{ position:'absolute', bottom:'15%', left:'3%', opacity:0.07 }} width="250" height="250" viewBox="0 0 24 24" fill="rgba(168,85,247,0.2)" stroke="#a855f7" strokeWidth="0.4">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
          </svg>
          <svg style={{ position:'absolute', top:'50%', left:'50%', transform:'translate(-50%,-50%)', opacity:0.05 }} width="800" height="800" viewBox="0 0 800 800">
            {[90,180,270,360].map(r => <circle key={r} cx="400" cy="400" r={r} fill="none" stroke="#ec4899" strokeWidth="1"/>)}
          </svg>
          {/* Heartbeat line */}
          <svg style={{ position:'absolute', bottom:'22%', right:'6%', opacity:0.18 }} width="220" height="60" viewBox="0 0 220 60">
            <motion.path d="M0 30 L40 30 L50 10 L60 50 L70 20 L80 40 L90 30 L220 30"
              fill="none" stroke="#ec4899" strokeWidth="2"
              animate={{ strokeDashoffset:[0,-220] }} style={{ strokeDasharray:220 }}
              transition={{ duration:2.5, repeat:Infinity, ease:'linear' }}/>
          </svg>
        </>
      )}

      {mode === 'Tourist Mode' && (
        <>
          {/* Compass rose */}
          <svg style={{ position:'absolute', bottom:'8%', right:'4%', opacity:0.18 }} width="200" height="200" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="46" fill="none" stroke="#10b981" strokeWidth="1"/>
            <circle cx="50" cy="50" r="32" fill="none" stroke="#10b981" strokeWidth="0.5" strokeDasharray="3 3"/>
            <motion.g animate={{ rotate:360 }} transition={{ duration:20, repeat:Infinity, ease:'linear' }} style={{ transformOrigin:'50px 50px' }}>
              <path d="M50 8 L55 50 L50 46 L45 50 Z" fill="#10b981" opacity="0.9"/>
              <path d="M50 92 L45 50 L50 54 L55 50 Z" fill="#10b981" opacity="0.4"/>
              <path d="M8 50 L50 45 L46 50 L50 55 Z" fill="#10b981" opacity="0.4"/>
              <path d="M92 50 L50 55 L54 50 L50 45 Z" fill="#10b981" opacity="0.7"/>
            </motion.g>
            <circle cx="50" cy="50" r="5" fill="#10b981"/>
          </svg>
          {/* Route dashes */}
          <svg style={{ position:'absolute', top:'18%', left:'8%', opacity:0.12 }} width="320" height="180" viewBox="0 0 320 180">
            <motion.path d="M0 140 Q100 60 160 90 Q230 120 320 30" fill="none" stroke="#10b981" strokeWidth="2.5" strokeDasharray="10 5"
              animate={{ strokeDashoffset:[0,-60] }} transition={{ duration:3, repeat:Infinity, ease:'linear' }}/>
            <circle cx="0" cy="140" r="5" fill="#10b981" opacity="0.8"/>
            <circle cx="320" cy="30" r="5" fill="#06b6d4" opacity="0.8"/>
          </svg>
          <svg style={{ position:'absolute', top:'50%', left:'50%', transform:'translate(-50%,-50%)', opacity:0.04 }} width="800" height="800" viewBox="0 0 800 800">
            {[100,200,300,380].map(r=><circle key={r} cx="400" cy="400" r={r} fill="none" stroke="#10b981" strokeWidth="1"/>)}
          </svg>
        </>
      )}

      {mode === 'Enterprise Mode' && (
        <>
          {/* Bar chart */}
          <svg style={{ position:'absolute', bottom:'12%', right:'3%', opacity:0.14 }} width="220" height="170" viewBox="0 0 220 170">
            {[{x:10,h:80},{x:55,h:130},{x:100,h:60},{x:145,h:150},{x:190,h:100}].map((b,i)=>(
              <motion.rect key={i} x={b.x} y={170-b.h} width="32" height={b.h} rx="4" fill="#f59e0b" opacity="0.7"
                animate={{ height:[b.h*0.7, b.h, b.h*0.85], y:[170-b.h*0.7, 170-b.h, 170-b.h*0.85] }}
                transition={{ duration:3+i*0.5, repeat:Infinity, ease:'easeInOut' }}/>
            ))}
          </svg>
          {/* Node network */}
          <svg style={{ position:'absolute', top:'6%', left:'4%', opacity:0.12 }} width="320" height="220" viewBox="0 0 320 220">
            {([[30,40],[140,70],[230,30],[290,120],[180,170],[60,140]] as [number,number][]).map((pt,i,arr)=>{
              const next = arr[(i+1)%arr.length];
              return <motion.line key={i} x1={pt[0]} y1={pt[1]} x2={next[0]} y2={next[1]} stroke="#f59e0b" strokeWidth="1"
                animate={{ opacity:[0.4,0.9,0.4] }} transition={{ duration:2+i*0.4, repeat:Infinity }}/>;
            })}
            {([[30,40],[140,70],[230,30],[290,120],[180,170],[60,140]] as [number,number][]).map((pt,i)=>(
              <motion.circle key={i} cx={pt[0]} cy={pt[1]} r="5" fill="#f59e0b"
                animate={{ r:[4,7,4], opacity:[0.6,1,0.6] }} transition={{ duration:2+i*0.3, repeat:Infinity }}/>
            ))}
          </svg>
          {/* Data rings */}
          <svg style={{ position:'absolute', top:'50%', left:'50%', transform:'translate(-50%,-50%)', opacity:0.05 }} width="900" height="900" viewBox="0 0 900 900">
            {[110,210,310,400].map((r,i)=>(
              <motion.circle key={r} cx="450" cy="450" r={r} fill="none" stroke="#f59e0b" strokeWidth="1" strokeDasharray={`${r*0.25} ${r*0.08}`}
                animate={{ rotate: i%2===0 ? 360:-360 }} transition={{ duration:20+i*5, repeat:Infinity, ease:'linear' }}
                style={{ transformOrigin:'450px 450px' }}/>
            ))}
          </svg>
          {/* Horizontal data sweep */}
          <motion.div animate={{ x:['-15%','110%'] }} transition={{ duration:4, repeat:Infinity, ease:'linear' }}
            style={{ position:'absolute', top:'37%', height:1, width:250, background:`linear-gradient(to right, transparent, rgba(245,158,11,0.6), transparent)`, pointerEvents:'none' }}/>
        </>
      )}
      {mode === 'System Mode' && (
        <>
          <svg style={{ position:'absolute', top:'10%', left:'5%', opacity:0.1 }} width="300" height="300" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="0.5">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
          </svg>
          <svg style={{ position:'absolute', bottom:'10%', right:'5%', opacity:0.08 }} width="400" height="400" viewBox="0 0 400 400">
            {[80, 160, 240].map((r, i) => (
              <motion.circle key={i} cx="200" cy="200" r={r} fill="none" stroke="#0ea5e9" strokeWidth="1" strokeDasharray="10 20"
                animate={{ rotate: i % 2 === 0 ? 360 : -360 }} transition={{ duration: 15 + i * 5, repeat: Infinity, ease: 'linear' }}
                style={{ transformOrigin: '200px 200px' }} />
            ))}
          </svg>
          <div style={{ position:'absolute', inset:0, background:'radial-gradient(circle at center, transparent 0%, rgba(15,23,42,0.4) 100%)', pointerEvents:'none' }}/>
        </>
      )}
    </div>
  );
};

const ModeBackground: React.FC<Props> = ({ mode }) => (
  <AnimatePresence mode="wait">
    <motion.div key={mode} initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }} transition={{ duration:0.8 }}>
      <BgLayer mode={mode} />
    </motion.div>
  </AnimatePresence>
);

export default ModeBackground;
