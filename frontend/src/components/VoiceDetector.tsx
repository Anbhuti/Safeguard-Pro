import React, { useEffect, useRef, useState } from 'react';

interface Props {
  contacts: { name: string; email: string }[];
  userLocation: [number, number] | null;
  onAlert: (transcript: string) => void;
}

const KEYWORDS = [
  'help', 'stop', 'no', 'stay back', 'leave me alone', 'get away', 
  'watch out', 'run', 'dont touch me', "don't touch me", 'i said no', 
  'back off', 'keep your distance', 'call the police', 'someone help me', 
  'call 911', 'call 112', 'i need help right now', 'send my location', 'danger', 
  'fire', 'emergency', 'save me', 'attack', 'i am in danger'
];
const ALERT_COOLDOWN_MS = 10000; // 10 seconds cooldown between alerts

const VoiceDetector: React.FC<Props> = ({ contacts: _contacts, userLocation: _userLocation, onAlert }) => {
  const [active, setActive] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [volume, setVolume] = useState(0);
  const recognitionRef = useRef<any>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const animFrameRef = useRef<number>(0);
  const lastAlertTimeRef = useRef<number>(0);

  const onAlertRef = useRef(onAlert);
  useEffect(() => { onAlertRef.current = onAlert; }, [onAlert]);

  const checkKeywords = (text: string) => KEYWORDS.some(kw => text.toLowerCase().includes(kw));

  const triggerAlert = (msg: string) => {
    const now = Date.now();
    if (now - lastAlertTimeRef.current > ALERT_COOLDOWN_MS) {
      lastAlertTimeRef.current = now;
      onAlertRef.current(msg);
    }
  };

  const startVoice = async () => {
    setActive(true);
    // Speech recognition
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SR) {
      const rec = new SR();
      rec.continuous = true;
      rec.interimResults = true;
      rec.lang = 'en-IN'; // Optimized for Indian English accents
      rec.maxAlternatives = 5; // Scan more results for better sensitivity
      
      rec.onresult = (e: any) => {
        let combinedText = "";
        for (let i = e.resultIndex; i < e.results.length; i++) {
          for (let j = 0; j < e.results[i].length; j++) {
            const transcript = e.results[i][j].transcript.toLowerCase();
            combinedText += transcript + " ";
            if (checkKeywords(transcript)) {
              triggerAlert(`VOICE THREAT DETECTED (Accent Optimized): ${transcript}`);
              break;
            }
          }
        }
        setTranscript(combinedText.trim());
      };
      rec.start();
      recognitionRef.current = rec;
    }
    // Volume analyser (screaming detection)
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const ctx = new AudioContext();
      const src = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      src.connect(analyser);
      audioCtxRef.current = ctx;
      analyserRef.current = analyser;
      const data = new Uint8Array(analyser.frequencyBinCount);
      const loop = () => {
        analyser.getByteFrequencyData(data);

        // Focus on mid-to-high frequencies (avoiding deep bass from music)
        // frequencyBinCount is 128. Bins ~10 to 80 represent roughly 1.5kHz to 12kHz
        let sum = 0;
        let count = 0;
        for (let i = 10; i < 80; i++) {
          sum += data[i];
          count++;
        }
        const avg = sum / count;
        setVolume(Math.round(avg));

        // Threshold adjusted to 140 (from 160) for shouting/screaming detection
        // Normal human talking is typically 60-90. Shouting/Screaming > 140.
        if (avg > 140) triggerAlert('HIGH INTENSITY VOCAL EVENT (Screaming/Shouting)');
        animFrameRef.current = requestAnimationFrame(loop);
      };
      loop();
    } catch { /* mic denied */ }
  };

  const stopVoice = () => {
    setActive(false);
    recognitionRef.current?.stop();
    audioCtxRef.current?.close();
    cancelAnimationFrame(animFrameRef.current);
    setTranscript('');
    setVolume(0);
  };

  return (
    <div style={{ padding: 16, background: 'rgba(99,102,241,0.05)', borderRadius: 16, border: '1px solid rgba(99,102,241,0.2)' }}>

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
        <div style={{ width: 32, height: 32, borderRadius: 9, background: active ? 'rgba(239,68,68,0.15)' : 'rgba(99,102,241,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: '0.3s', boxShadow: active ? '0 0 12px rgba(239,68,68,0.3)' : 'none' }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={active ? '#ef4444' : '#6366f1'} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z" />
            <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
            <line x1="12" y1="19" x2="12" y2="22" />
          </svg>
        </div>
        <div>
          <div style={{ fontSize: 12, fontWeight: 800, color: active ? '#ef4444' : '#6366f1', letterSpacing: '0.04em' }}>VOICE SHIELD</div>
          <div style={{ fontSize: 9, color: 'var(--muted)', letterSpacing: '0.06em' }}>INDIAN ENGLISH OPTIMIZED</div>
        </div>
        {active && (
          <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 5 }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#ef4444', display: 'inline-block', boxShadow: '0 0 6px #ef4444' }} className="animate-pulse-ring" />
            <span style={{ fontSize: 9, color: '#ef4444', fontWeight: 800, letterSpacing: '0.06em' }}>LIVE</span>
          </div>
        )}
      </div>

      {/* Volume Visualizer */}
      {active && (
        <div style={{ marginBottom: 12, padding: '10px', background: 'rgba(239,68,68,0.06)', borderRadius: 10, border: '1px solid rgba(239,68,68,0.15)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
            <span style={{ fontSize: 9, color: 'var(--muted)', letterSpacing: '0.06em', fontWeight: 600 }}>MIC VOLUME</span>
            <span style={{ fontSize: 9, color: volume > 160 ? '#ef4444' : '#6366f1', fontWeight: 800 }}>{volume > 160 ? '⚠ ALERT' : `${volume}/255`}</span>
          </div>
          <div style={{ height: 5, background: 'rgba(255,255,255,0.06)', borderRadius: 4, overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${(volume / 255) * 100}%`, background: volume > 160 ? 'linear-gradient(to right,#f59e0b,#ef4444)' : 'linear-gradient(to right,#6366f1,#a855f7)', borderRadius: 4, transition: 'width 0.1s' }} />
          </div>
          {transcript && (
            <div style={{ fontSize: 10, color: 'var(--muted)', marginTop: 8, fontStyle: 'italic', lineHeight: 1.4 }}>
              "{transcript.slice(-90)}"
            </div>
          )}
        </div>
      )}

      {/* Start/Stop Button */}
      <button
        onClick={active ? stopVoice : startVoice}
        style={{
          width: '100%', padding: '11px 12px', borderRadius: 10, cursor: 'pointer',
          fontWeight: 800, fontSize: 12, letterSpacing: '0.06em', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
          background: active ? 'rgba(239,68,68,0.15)' : 'linear-gradient(135deg,#6366f1,#a855f7)',
          color: active ? '#ef4444' : '#fff',
          border: `1px solid ${active ? 'rgba(239,68,68,0.3)' : 'transparent'}`,
          boxShadow: active ? 'none' : '0 4px 14px rgba(99,102,241,0.35)',
          transition: 'all 0.2s'
        }}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z" />
          <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
          <line x1="12" y1="19" x2="12" y2="22" />
        </svg>
        {active ? 'Deactivate Voice Shield' : 'Start Voice Shield'}
      </button>
    </div>
  );
};

export default VoiceDetector;
