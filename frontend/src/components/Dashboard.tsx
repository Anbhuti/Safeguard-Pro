import React, { useState, useEffect } from 'react';
import { AreaChart, Area, BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { motion } from 'framer-motion';
import { api } from '../api';
import type { AnalyticsFilters, AnalyticsKPI, AnalyticsFilterOptions } from '../api';
import { Filter, Activity, MapPin, Clock, Shield, AlertTriangle, BarChart3, Settings2, Download, Info } from 'lucide-react';
import { toast } from 'react-hot-toast';

const COLORS = ['#6366f1','#a855f7','#ec4899','#ef4444','#f59e0b','#10b981','#3b82f6','#06b6d4','#84cc16','#f97316', '#4f46e5', '#db2777', '#ca8a04', '#059669', '#2563eb'];

const X_OPTIONS = [
  { value: 'hour', label: 'Hour of Day' },
  { value: 'day_of_week', label: 'Day of Week' },
  { value: 'month', label: 'Month' },
  { value: 'year', label: 'Year' },
  { value: 'primary_type', label: 'Crime Category' },
  { value: 'location_description', label: 'Location Type' },
  { value: 'district', label: 'Police District' },
  { value: 'arrest', label: 'Arrest Success' },
  { value: 'domestic', label: 'Domestic Status' },
  { value: 'near_hotspot', label: 'Hotspot Proximity' }
];

const Y_OPTIONS = [
  { value: 'count', label: 'Incident Volume' },
  { value: 'avg_risk', label: 'Avg Risk Score' }
];

const CHART_TYPES = ['Area', 'Bar', 'Line', 'Pie'];

const Card: React.FC<{children:React.ReactNode, style?: React.CSSProperties}> = ({children, style}) => (
  <div className="glass-card" style={{
    background:'rgba(15, 23, 42, 0.4)', border:'1px solid rgba(148,163,184,0.1)', borderRadius:32, padding:24, 
    boxShadow: '0 10px 30px rgba(0,0,0,0.04)', ...style
  }}>
    {children}
  </div>
);

// --- Dynamic Chart Widget ---
interface WidgetProps {
  title: string;
  initialX: string;
  initialY: string;
  initialType: string;
  globalFilters: AnalyticsFilters;
}

const DynamicChartWidget: React.FC<WidgetProps> = ({ title, initialX, initialY, initialType, globalFilters }) => {
  const [xAxis, setXAxis] = useState(initialX);
  const [yAxis, setYAxis] = useState(initialY);
  const [chartType, setChartType] = useState(initialType);
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const getExplanation = () => {
    const yLabel = Y_OPTIONS.find(o => o.value === yAxis)?.label || yAxis;
    const xLabel = X_OPTIONS.find(o => o.value === xAxis)?.label || xAxis;
    
    let analysis = "";
    if (xAxis === 'hour') analysis = "This output identifies the exact peak volatility periods within a 24-hour cycle. By analyzing these spikes, you can pinpoint high-risk windows where criminal activity is statistically most frequent, allowing for preemptive safety planning.";
    else if (xAxis === 'day_of_week') analysis = "This reveals the weekly cycle of public safety. It allows you to analyze how activity surges during weekends or specific weekdays, providing a clear map of which days require maximum situational awareness.";
    else if (xAxis === 'primary_type') analysis = "This breaks down the city's specific threat profile. It gives you a direct count of which crimes are most active, allowing you to prioritize your safety measures against the most common risks in your current vicinity.";
    else if (xAxis === 'location_description') analysis = "This identifies the environmental triggers of crime. It allows you to analyze which specific types of premises (like Alleys, Parking Lots, or Apartments) are most vulnerable, helping you avoid high-risk settings altogether.";
    else if (xAxis === 'district') analysis = "This output provides a jurisdictional safety audit. It compares the response and density levels across different police districts, helping you identify which administrative zones are currently under higher pressure.";
    else if (xAxis === 'arrest') analysis = "This measures the enforcement outcome. It provides a clear ratio of successful interventions vs. unsolved incidents, giving you a realistic outlook on police presence and success rates in your area.";
    else if (xAxis === 'near_hotspot') analysis = "This confirms the precision of historical safety zones. It allows you to analyze if recent incidents are sticking to known danger clusters, verifying the accuracy of our AI's hotspot predictive engine.";
    else analysis = `This comparison outputs a correlation map between ${xLabel} and ${yLabel}. It helps you visualize how these two factors influence overall incident density across the 172K record database.`;

    const impact = yAxis === 'avg_risk' 
      ? "Focus on 'Severity Index' rather than just volume to understand the true danger level of these incidents." 
      : "High volumes indicate density hotspots where surveillance and caution should be maximized.";

    const metrics = [
      { 
        name: xLabel, 
        desc: xAxis === 'hour' ? 'Divides the day into 24 temporal segments to track time-based risk.' :
              xAxis === 'day_of_week' ? 'Groups data by day to identify weekly mobility and volatility patterns.' :
              xAxis === 'primary_type' ? 'Categorizes incidents by legal severity to profile the nature of the threat.' :
              xAxis === 'location_description' ? 'Profiles the physical setting where the incident occurred for environmental auditing.' :
              xAxis === 'district' ? 'Segments the city by police administrative boundaries for response analysis.' :
              xAxis === 'arrest' ? 'A boolean flag indicating if the incident resulted in a successful police arrest.' :
              xAxis === 'near_hotspot' ? 'A proximity metric indicating if the event occurred within 500m of a known cluster.' :
              'A mission-critical data column extracted from the Chicago safety database.'
      },
      {
        name: yLabel,
        desc: yAxis === 'count' ? 'A raw summation of recorded incidents. It measures pure incident density and activity volume.' :
              yAxis === 'avg_risk' ? 'A weighted AI intensity score (0-100) reflecting the severity and danger level of the crimes.' :
              'The primary quantitative metric used to measure safety performance.'
      }
    ];

    return { title: `${yLabel} vs ${xLabel}`, analysis, impact, metrics };
  };

  const explanation = getExplanation();

  useEffect(() => {
    let active = true;
    setLoading(true);
    api.queryAnalytics(globalFilters, xAxis, yAxis).then(res => {
      if(active) { 
        if (Array.isArray(res)) setData(res);
        else setData([]);
        setLoading(false); 
      }
    }).catch(() => {
      if(active) setLoading(false);
    });
    return () => { active = false; };
  }, [globalFilters, xAxis, yAxis]);

  const renderChart = () => {
    if (loading) return <div style={{height: 240, display:'flex', alignItems:'center', justifyContent:'center'}}><div className="animate-pulse" style={{color:'var(--muted)'}}>Querying AI...</div></div>;
    if (data.length === 0) return <div style={{height: 240, display:'flex', alignItems:'center', justifyContent:'center'}}><div style={{color:'var(--muted)'}}>No Data Found</div></div>;

    if (chartType === 'Pie') {
      return (
        <ResponsiveContainer width="100%" height={240}>
          <PieChart>
            <Pie data={data} nameKey="x" dataKey="y" innerRadius={50} outerRadius={80} paddingAngle={2}>
              {data.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} stroke="none"/>)}
            </Pie>
            <Tooltip contentStyle={{background:'#0f172a', border:'none', borderRadius:12, fontSize:12, color: '#fff', boxShadow: '0 10px 30px rgba(0,0,0,0.5)'}} itemStyle={{color:'#fff', fontWeight:700}} labelStyle={{color:'#94a3b8', marginBottom:4}}/>
          </PieChart>
        </ResponsiveContainer>
      );
    }

    const color = COLORS[Math.floor(Math.random() * COLORS.length)];

    return (
      <ResponsiveContainer width="100%" height={260}>
        {chartType === 'Bar' ? (
          <BarChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <XAxis dataKey="x" stroke="#ffffff" fontSize={11} fontWeight={800} tickLine={true} axisLine={true} dy={5}/>
            <YAxis stroke="#ffffff" fontSize={11} fontWeight={800} tickLine={true} axisLine={true}/>
            <Tooltip contentStyle={{background:'#0f172a', border:'1px solid #334155', borderRadius:12, fontSize:12, color: '#fff', boxShadow: '0 10px 30px rgba(0,0,0,0.5)'}} itemStyle={{color:'#fff', fontWeight:700}} labelStyle={{color:'#fff', marginBottom:4}}/>
            <Bar dataKey="y" fill={color} radius={[4,4,0,0]}/>
          </BarChart>
        ) : chartType === 'Line' ? (
          <LineChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <XAxis dataKey="x" stroke="#ffffff" fontSize={11} fontWeight={800} tickLine={true} axisLine={true} dy={5}/>
            <YAxis stroke="#ffffff" fontSize={11} fontWeight={800} tickLine={true} axisLine={true}/>
            <Tooltip contentStyle={{background:'#0f172a', border:'1px solid #334155', borderRadius:12, fontSize:12, color: '#fff', boxShadow: '0 10px 30px rgba(0,0,0,0.5)'}} itemStyle={{color:'#fff', fontWeight:700}} labelStyle={{color:'#fff', marginBottom:4}}/>
            <Line type="monotone" dataKey="y" stroke={color} strokeWidth={4} dot={{r:4, fill:color, stroke:'#fff', strokeWidth:2}}/>
          </LineChart>
        ) : (
          <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id={`grad-${title.replace(/ /g,'-')}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={color} stopOpacity={0.4}/>
                <stop offset="95%" stopColor={color} stopOpacity={0}/>
              </linearGradient>
            </defs>
            <XAxis dataKey="x" stroke="#ffffff" fontSize={11} fontWeight={800} tickLine={true} axisLine={true} dy={5}/>
            <YAxis stroke="#ffffff" fontSize={11} fontWeight={800} tickLine={true} axisLine={true}/>
            <Tooltip contentStyle={{background:'#0f172a', border:'1px solid #334155', borderRadius:12, fontSize:12, color: '#fff', boxShadow: '0 10px 30px rgba(0,0,0,0.5)'}} itemStyle={{color:'#fff', fontWeight:700}} labelStyle={{color:'#fff', marginBottom:4}}/>
            <Area type="monotone" dataKey="y" stroke={color} strokeWidth={4} fill={`url(#grad-${title.replace(/ /g,'-')})`}/>
          </AreaChart>
        )}
      </ResponsiveContainer>
    );
  };

  return (
    <motion.div 
      whileHover={{ 
        scale: 1.03, 
        zIndex: 10,
        boxShadow: '0 30px 60px rgba(0,0,0,0.5), 0 0 25px rgba(14,165,233,0.15)'
      }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      className="intelligence-chart-card glass-card" 
      style={{ 
        background: 'rgba(15, 23, 42, 0.6)', 
        borderRadius: 32, 
        padding: '24px 20px', 
        border: `2px solid rgba(255,255,255,0.1)`,
        display:'flex', 
        flexDirection:'column',
        position: 'relative',
        overflow: 'hidden',
        boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
        width: '100%',
        boxSizing: 'border-box'
      }}
    >
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:20, flexWrap:'wrap', gap:10}}>
        <div style={{fontWeight:900, fontSize:18, letterSpacing:'-0.02em', color: '#fff', display:'flex', alignItems:'center', gap:10}}>
          <Activity size={20} color="#0ea5e9"/> {explanation.title}
        </div>
        <div style={{ display: 'flex', gap: 4, flexWrap:'wrap' }}>
          {CHART_TYPES.map(t => (
            <button key={t} onClick={() => setChartType(t)} style={{
              padding: '6px 10px', borderRadius: 8, border: 'none', cursor: 'pointer', fontSize: 10, fontWeight: 900, transition: 'all 0.2s',
              background: chartType === t ? '#0ea5e9' : 'rgba(255,255,255,0.05)',
              color: '#fff',
              border: chartType === t ? 'none' : '1px solid rgba(255,255,255,0.1)'
            }}>
              {t}
            </button>
          ))}
        </div>
      </div>
      
      <motion.div 
        whileHover={{ scale: 1.05 }}
        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
        style={{ flex: 1, minHeight: 260, marginBottom: 20, width: '100%' }}
      >
        {renderChart()}
      </motion.div>

      <div style={{ borderTop:'2px solid rgba(255,255,255,0.05)', paddingTop:16, marginTop:10 }}>
        <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:10 }}>
          <div style={{ width:10, height:10, borderRadius:'50%', background:'#0ea5e9', boxShadow:'0 0 15px #0ea5e9' }}/>
          <span style={{ fontSize:12, fontWeight:900, color:'#fff', textTransform:'uppercase', letterSpacing:'0.05em' }}>AI Intelligence Insight</span>
        </div>
        <p className="ai-insight-text" style={{ fontSize:14, color:'#fff', lineHeight:1.5, fontWeight:600 }}>
          {explanation.analysis}
        </p>
        <p className="strategic-impact-text" style={{ fontSize:13, color:'#94a3b8', marginTop:10, fontStyle:'italic', display:'flex', alignItems:'center', gap:6 }}>
          <Info size={14} color="#0ea5e9"/> <span style={{ fontWeight:900, color:'#fff' }}>Strategic Impact:</span> {explanation.impact}
        </p>
      </div>

      <div style={{ marginTop:20, background:'rgba(255,255,255,0.03)', padding:16, borderRadius:20, border:'1px solid rgba(255,255,255,0.05)' }}>
        <div style={{ fontSize:11, fontWeight:900, color:'#0ea5e9', textTransform:'uppercase', letterSpacing:'0.08em', marginBottom:10 }}>Metric Methodology</div>
        <div className="metric-methodology-content" style={{ display:'flex', flexDirection:'column', gap:10 }}>
          {explanation.metrics.map((m, i) => (
            <div key={i} style={{ display:'flex', gap:10 }}>
              <div style={{ minWidth:110, fontSize:12, fontWeight:900, color:'#fff' }}>{m.name}</div>
              <div style={{ fontSize:12, color:'#94a3b8', lineHeight:1.3, fontWeight:500 }}>{m.desc}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ marginTop: 20, display: 'flex', gap: 10, flexWrap:'wrap' }}>
        <select value={xAxis} onChange={e => setXAxis(e.target.value)} style={{ flex: 1, minWidth:120, padding: '12px', borderRadius: 14, border: '2px solid rgba(255,255,255,0.1)', fontSize: 13, fontWeight: 800, color: '#fff', background: '#0f172a', cursor:'pointer' }}>
          {X_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
        <select value={yAxis} onChange={e => setYAxis(e.target.value)} style={{ flex: 1, minWidth:120, padding: '12px', borderRadius: 14, border: '2px solid rgba(255,255,255,0.1)', fontSize: 13, fontWeight: 800, color: '#fff', background: '#0f172a', cursor:'pointer' }}>
          {Y_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      </div>
    </motion.div>
  );
};

// --- Risk Forecast Widget ---

const RiskForecastWidget: React.FC<{ filters: AnalyticsFilters }> = ({ filters }) => {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchForecast = async () => {
      setLoading(true);
      try {
        const res = await api.getForecast(filters);
        setData(res);
      } catch (err) {
        console.error("Forecast error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchForecast();
  }, [filters]);

  // Calculate next day date in Chicago
  const getChicagoNextDay = () => {
    const now = new Date();
    // Chicago is typically UTC-6 or UTC-5. Let's just use a simple offset or assume server handles it.
    // We'll just show "Projected Horizon: [Next 24 Hours]"
    const tomorrow = new Date(now);
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
  };

  if (loading) return <div style={{height:300, display:'flex', alignItems:'center', justifyContent:'center', color:'#fff'}}>Calculating Neural Horizon...</div>;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02, boxShadow: '0 30px 60px rgba(0,0,0,0.5)' }}
      style={{ 
        background: 'rgba(15, 23, 42, 0.8)', 
        borderRadius: 32, 
        padding: 32, 
        border: '2px solid #0ea5e960',
        marginTop: 40,
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <div style={{ position: 'absolute', top: 0, right: 0, padding: '20px', opacity: 0.1 }}>
        <Shield size={120} color="#0ea5e9"/>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 32, position: 'relative', zIndex: 2 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
            <div style={{ padding: 8, background: 'rgba(14,165,233,0.1)', borderRadius: 12 }}>
              <Clock size={24} color="#0ea5e9"/>
            </div>
            <h2 style={{ fontSize: 24, fontWeight: 900, color: '#fff', margin: 0 }}>Neural Risk Horizon</h2>
          </div>
          <p style={{ color: '#94a3b8', fontSize: 14, fontWeight: 600, margin: 0 }}>
            24-Hour Predictive Intelligence Matrix • {getChicagoNextDay()}
          </p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: 11, fontWeight: 900, color: '#0ea5e9', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 4 }}>Primary Vector</div>
          <div style={{ fontSize: 16, fontWeight: 800, color: '#fff' }}>Chicago Metro Area</div>
        </div>
      </div>

      <div style={{ height: 400, width: '100%', marginBottom: 40, position: 'relative', zIndex: 2 }}>
        <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ bottom: 40, left: 10, right: 10 }}>
              <defs>
                <linearGradient id="forecastGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis 
                dataKey="display" 
                stroke="#ffffff" 
                fontSize={12} 
                fontWeight={900} 
                tickLine={true} 
                axisLine={true} 
                interval={2} // Show every 3rd label to avoid crowding
                dy={15} 
                angle={-20} 
                textAnchor="end"
              />
              <YAxis 
                stroke="#ffffff" 
                fontSize={12} 
                fontWeight={900} 
                tickLine={true} 
                axisLine={true} 
                domain={[0, 100]} 
                tickFormatter={(val) => `${val}%`}
                label={{ value: 'AI RISK SCORE %', angle: -90, position: 'insideLeft', fill: '#ffffff', fontSize: 12, fontWeight: 900, dy: -10 }}
              />
              <Tooltip 
                contentStyle={{ background: '#0f172a', border: '1px solid #0ea5e960', borderRadius: 16, boxShadow: '0 10px 30px rgba(0,0,0,0.5)' }}
                itemStyle={{ color: '#fff', fontWeight: 700 }}
                labelStyle={{ color: '#0ea5e9', fontWeight: 900, marginBottom: 8 }}
              />
              <Legend verticalAlign="top" height={36} content={(props) => (
                <div style={{ display: 'flex', gap: 20, justifyContent: 'center', marginBottom: 20 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{ width: 12, height: 12, borderRadius: 2, background: '#0ea5e9' }}/>
                    <span style={{ fontSize: 11, fontWeight: 900, color: '#fff', textTransform: 'uppercase' }}>AI Predicted Risk</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{ width: 12, height: 12, borderRadius: 2, background: 'rgba(14,165,233,0.2)' }}/>
                    <span style={{ fontSize: 11, fontWeight: 900, color: '#fff', textTransform: 'uppercase' }}>Confidence Zone (Probability Area)</span>
                  </div>
                </div>
              )}/>
              <Area name="Confidence Interval (Upper)" type="monotone" dataKey="high" stroke="none" fill="#0ea5e9" fillOpacity={0.1} />
              <Area name="Confidence Interval (Lower)" type="monotone" dataKey="low" stroke="none" fill="#0f172a" fillOpacity={1} />
              <Area 
                name="AI Predicted Risk"
                type="monotone" 
                dataKey="risk" 
                stroke="#0ea5e9" 
                strokeWidth={5} 
                fill="url(#forecastGrad)" 
                dot={{ r: 5, fill: '#0ea5e9', stroke: '#fff', strokeWidth: 2 }}
                activeDot={{ r: 8, fill: '#fff', stroke: '#0ea5e9', strokeWidth: 4 }}
              />
            </AreaChart>
        </ResponsiveContainer>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, position: 'relative', zIndex: 2 }}>
        <div style={{ background: 'rgba(255,255,255,0.03)', padding: 24, borderRadius: 24, border: '1px solid rgba(255,255,255,0.05)' }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: '#0ea5e9', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 16 }}>Intelligence Key</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div>
              <div style={{ fontSize: 14, fontWeight: 900, color: '#fff', marginBottom: 4 }}>📈 Predicted Risk</div>
              <p style={{ fontSize: 13, color: '#94a3b8', lineHeight: 1.5, margin: 0 }}>The primary safety score calculated by the Neural Engine based on real-time environmental triggers and historical density.</p>
            </div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 900, color: '#fff', marginBottom: 4 }}>🛡️ Upper Bound</div>
              <p style={{ fontSize: 13, color: '#94a3b8', lineHeight: 1.5, margin: 0 }}>The maximum potential threat level if current risk factors escalate beyond standard projections.</p>
            </div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 900, color: '#fff', marginBottom: 4 }}>📉 Lower Bound</div>
              <p style={{ fontSize: 13, color: '#94a3b8', lineHeight: 1.5, margin: 0 }}>The minimum expected risk level assuming optimal safety conditions and historical compliance.</p>
            </div>
          </div>
        </div>
        
        <div style={{ background: 'rgba(255,255,255,0.03)', padding: 24, borderRadius: 24, border: '1px solid rgba(255,255,255,0.05)' }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: '#10b981', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 16 }}>Operational Impact</div>
          <p style={{ fontSize: 14, color: '#cbd5e1', lineHeight: 1.6, margin: 0, fontWeight: 600 }}>
            The shaded "Confidence Zone" between the bounds indicates a 95% statistical probability. Tactical decisions should be based on the **Predicted Risk**, while emergency resource allocation should account for the **Upper Bound** as a worst-case scenario.
          </p>
          <div style={{ marginTop: 24, padding: 16, background: 'rgba(16,185,129,0.1)', borderRadius: 16, border: '1px solid rgba(16,185,129,0.2)' }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: '#10b981', display: 'flex', alignItems: 'center', gap: 8 }}>
              <Shield size={16}/> ACTIONABLE FORESIGHT ACTIVE
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};


// --- Main Dashboard Component ---

const Dashboard: React.FC = () => {
  const [filterOpts, setFilterOpts] = useState<AnalyticsFilterOptions | null>(null);
  const [filters, setFilters] = useState<AnalyticsFilters>({});
  const [kpis, setKpis] = useState<AnalyticsKPI | null>(null);
  const [loading, setLoading] = useState(true);

  // Load available filter options once
  useEffect(() => {
    api.getFilters().then(setFilterOpts).catch(()=>{});
  }, []);

  // Reload KPIs whenever filters change
  useEffect(() => {
    setLoading(true);
    api.getKPIs(filters).then(res => {
      setKpis(res);
      setLoading(false);
    }).catch(()=>{ setLoading(false); });
  }, [filters]);

  const updateFilter = (key: keyof AnalyticsFilters, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  if (!filterOpts || (!kpis && loading)) {
    return (
      <div style={{display:'flex',alignItems:'center',justifyContent:'center',height:400,flexDirection:'column',gap:12}}>
        <div style={{width:40,height:40,border:'3px solid #6366f1',borderTopColor:'transparent',borderRadius:'50%',animation:'spin 1s linear infinite'}}/>
        <p style={{color:'#94a3b8',fontSize:13}}>Initializing Deep Analysis Engine...</p>
      </div>
    );
  }

  const statCards = [
    { 
      label:'Filtered Incidents', 
      value: kpis ? kpis.total_incidents.toLocaleString() : '0', 
      icon: <Activity/>, 
      color:'#6366f1', 
      basis: 'Total count of crimes matching your selected filters.'
    },
    { 
      label:'Avg Risk Score', 
      value: kpis ? kpis.avg_risk.toFixed(2) : '0', 
      icon: <AlertTriangle/>, 
      color:'#f59e0b', 
      basis: 'The average threat level (0-100) across all filtered events.'
    },
    { 
      label:'Hotspot Zones', 
      value: kpis ? kpis.hotspots.toLocaleString() : '0', 
      icon: <MapPin/>, 
      color:'#ef4444', 
      basis: 'Clusters where multiple crimes have been historically recorded.'
    },
    { 
      label:'Peak Crime Hour', 
      value: kpis?.peak_hour || '-', 
      icon: <Clock/>, 
      color:'#a855f7', 
      basis: 'The time of day when most incidents are reported.'
    },
    { 
      label:'Top Crime Type', 
      value: kpis?.top_crime ? kpis.top_crime.substring(0,12) : '-', 
      icon: <BarChart3/>, 
      color:'#06b6d4', 
      basis: 'The most frequent category of crime in this data slice.'
    },
    { 
      label:'Safety Index', 
      value: kpis ? `${kpis.safety_index}%` : '0%', 
      icon: <Shield/>, 
      color:'#10b981', 
      basis: 'Overall safety percentage (100 minus average risk).'
    },
  ];

  return (
    <div style={{ color: '#fff' }}>
      {/* --- GLOBAL SLICERS --- */}
      <Card style={{marginBottom: 32, padding: 32, border: '1px solid rgba(148,163,184,0.1)', background: 'rgba(15, 23, 42, 0.4)'}}>
        <div style={{display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:20}}>
          <div style={{display:'flex', alignItems:'center', gap:10, color: '#fff', fontWeight:900, fontSize:20}}>
            <Filter size={22} color="#0ea5e9"/> Global Data Slicers
          </div>
          <button onClick={() => {
            const chartCards = Array.from(document.querySelectorAll('.intelligence-chart-card')).map((card, i) => {
              const svgContainer = card.querySelector('.recharts-responsive-container');
              const svg = svgContainer?.querySelector('svg');
              if (!svg) return '';
              
              const clone = svg.cloneNode(true) as SVGElement;
              clone.setAttribute('width', '100%');
              clone.setAttribute('height', '300');
              clone.setAttribute('viewBox', `0 0 ${svg.clientWidth || 800} ${svg.clientHeight || 300}`);

              const insight = card.querySelector('.ai-insight-text')?.innerHTML || '';

              return `
                <div class="section" style="break-inside: avoid; border: 1px solid #e2e8f0; border-radius: 24px; padding: 32px; margin-bottom: 40px;">
                  <h3 class="section-title">Visual Intelligence Module #${i+1}</h3>
                  <div style="background: #fff; padding: 10px; margin-bottom: 24px;">
                    ${clone.outerHTML}
                  </div>
                  
                  <div style="border-top: 1px solid #f1f5f9; padding-top: 20px;">
                    <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 12px;">
                      <div style="width: 10px; height: 10px; border-radius: 50%; background: #0ea5e9;"></div>
                      <span style="font-size: 12px; font-weight: 900; color: #1e293b; text-transform: uppercase;">AI Intelligence Insight</span>
                    </div>
                    <p style="font-size: 14px; color: #475569; font-weight: 600; line-height: 1.6;">${insight}</p>
                  </div>
                </div>
              `;
            }).join('');

            const reportHtml = `
              <html>
                <head>
                  <title>Full Intelligence Audit</title>
                  <style>
                    body { font-family: sans-serif; padding: 40px; color: #0f172a; line-height: 1.6; background: #f1f5f9; }
                    .report-container { max-width: 1000px; margin: 0 auto; background: #fff; padding: 60px; border-radius: 32px; }
                    .header { border-bottom: 4px solid #0ea5e9; padding-bottom: 24px; margin-bottom: 48px; }
                    .section-title { font-size: 14px; font-weight: 900; color: #0ea5e9; text-transform: uppercase; border-left: 4px solid #0ea5e9; padding-left: 16px; margin-bottom: 24px; }
                    .kpi-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; margin-bottom: 48px; }
                    .kpi-card { background: #f8fafc; border: 1px solid #e2e8f0; padding: 24px; border-radius: 20px; }
                  </style>
                </head>
                <body>
                  <div class="report-container">
                    <div class="header"><h1>Visual Intelligence Audit</h1><p>Generated ${new Date().toLocaleString()}</p></div>
                    <div class="section">
                      <h2 class="section-title">Operational Context</h2>
                      <p><strong>Years:</strong> ${filters.years?.join(', ') || 'All'}</p>
                    </div>
                    <div class="section"><h2 class="section-title">KPI Intelligence</h2><div class="kpi-grid">${statCards.map(s => `<div class="kpi-card"><div>${s.label}</div><div style="font-size:24px; font-weight:900; color:#0ea5e9;">${s.value}</div></div>`).join('')}</div></div>
                    <div class="section"><h2 class="section-title">Tactical Modules</h2>${chartCards}</div>
                  </div>
                </body>
              </html>
            `;
            const blob = new Blob([reportHtml], { type: 'text/html' });
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `Intelligence_Audit_${new Date().toISOString().split('T')[0]}.html`;
            document.body.appendChild(a); a.click(); document.body.removeChild(a); window.URL.revokeObjectURL(url);
            toast.success('Full Intelligence Audit Generated');
          }} className="btn-primary" style={{padding:'12px 24px', fontSize:14, display:'flex', alignItems:'center', gap:10, background:'linear-gradient(to right, #0ea5e9, #6366f1)', border:'none', borderRadius: 16, fontWeight: 900, cursor: 'pointer', color: '#fff'}}>
            <Download size={18}/> Generate Full Intelligence Audit (HTML)
          </button>
        </div>

        <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(200px, 1fr))', gap:24}}>
          
          <div>
            <div style={{fontSize:11, color:'#ffffff', marginBottom:10, textTransform:'uppercase', fontWeight: 900, letterSpacing:'0.05em'}}>Filter by Year</div>
            <select style={{width:'100%', padding:'14px', borderRadius:16, background: '#0f172a', border: '2px solid rgba(255,255,255,0.1)', color: '#fff', fontWeight: 800, cursor:'pointer'}} onChange={e => {
              const val = e.target.value;
              updateFilter('years', val ? [parseInt(val)] : undefined);
            }}>
              <option value="" style={{background:'#0f172a', color:'#fff'}}>All Years</option>
              {filterOpts.years.map(y => <option key={y} value={y} style={{background:'#0f172a', color:'#fff'}}>{y}</option>)}
            </select>
          </div>

          <div>
            <div style={{fontSize:11, color:'#ffffff', marginBottom:10, textTransform:'uppercase', fontWeight: 900, letterSpacing:'0.05em'}}>Filter by Category</div>
            <select style={{width:'100%', padding:'14px', borderRadius:16, background: '#0f172a', border: '2px solid rgba(255,255,255,0.1)', color: '#fff', fontWeight: 800, cursor:'pointer'}} onChange={e => {
              const val = e.target.value;
              updateFilter('crime_types', val ? [val] : undefined);
            }}>
              <option value="" style={{background:'#0f172a', color:'#fff'}}>All Categories</option>
              {filterOpts.crime_types.map(c => <option key={c} value={c} style={{background:'#0f172a', color:'#fff'}}>{c}</option>)}
            </select>
          </div>

          <div>
            <div style={{fontSize:11, color:'#ffffff', marginBottom:10, textTransform:'uppercase', fontWeight: 900, letterSpacing:'0.05em'}}>Time Context</div>
            <select style={{width:'100%', padding:'14px', borderRadius:16, background: '#0f172a', border: '2px solid rgba(255,255,255,0.1)', color: '#fff', fontWeight: 800, cursor:'pointer'}} value={filters.is_night ?? ""} onChange={e => {
              const val = e.target.value;
              updateFilter('is_night', val === "" ? undefined : parseInt(val));
            }}>
              <option value="" style={{background:'#0f172a', color:'#fff'}}>All Hours</option>
              <option value="1" style={{background:'#0f172a', color:'#fff'}}>Night Only</option>
              <option value="0" style={{background:'#0f172a', color:'#fff'}}>Day Only</option>
            </select>
          </div>

          <div>
            <div style={{fontSize:11, color:'#ffffff', marginBottom:10, textTransform:'uppercase', fontWeight: 900, letterSpacing:'0.05em'}}>Day Context</div>
            <select style={{width:'100%', padding:'14px', borderRadius:16, background: '#0f172a', border: '2px solid rgba(255,255,255,0.1)', color: '#fff', fontWeight: 800, cursor:'pointer'}} value={filters.is_weekend ?? ""} onChange={e => {
              const val = e.target.value;
              updateFilter('is_weekend', val === "" ? undefined : parseInt(val));
            }}>
              <option value="" style={{background:'#0f172a', color:'#fff'}}>All Days</option>
              <option value="1" style={{background:'#0f172a', color:'#fff'}}>Weekends Only</option>
              <option value="0" style={{background:'#0f172a', color:'#fff'}}>Weekdays Only</option>
            </select>
          </div>

        </div>
      </Card>

      {/* --- KPIs --- */}
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(250px,1fr))',gap:16, marginBottom:32}}>
        {statCards.map((s, i) => (
          <motion.div 
            key={i} 
            whileHover={{ y: -8, scale: 1.02 }}
            style={{ 
              background: `linear-gradient(135deg, #0f172a 0%, #1e3a8a 100%)`, 
              border:`1px solid rgba(14,165,233,0.3)`, 
              borderRadius:24, 
              padding:28, 
              position:'relative', 
              overflow:'hidden', 
              boxShadow: `0 15px 40px rgba(0, 0, 0, 0.5), 0 0 20px rgba(14,165,233,0.1)`, 
              transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
              backdropFilter: 'blur(12px)'
            }}
          >
            <div style={{position:'absolute', right:-15, top:-15, opacity:0.12, color:'#fff', transform:'scale(4)'}}>
              {s.icon}
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <div style={{ padding: 8, background: 'rgba(255,255,255,0.1)', borderRadius: 10, color: '#fff' }}>
                {React.cloneElement(s.icon as React.ReactElement, { size: 18 })}
              </div>
              <div style={{fontSize:12, color: '#ffffff', textTransform:'uppercase', letterSpacing:'0.12em', position:'relative', zIndex:1, fontWeight: 900}}>{s.label}</div>
            </div>

            <div style={{fontSize:40, fontWeight:900, color: '#ffffff', position:'relative', zIndex:1, marginBottom: 16, letterSpacing: '-0.02em', textShadow: '0 4px 12px rgba(0,0,0,0.4)'}}>{s.value}</div>
            
            <div style={{fontSize:12, color: '#ffffff', position:'relative', zIndex:1, fontWeight: 700, lineHeight: 1.5, background: 'rgba(0,0,0,0.25)', padding: '12px 16px', borderRadius: 16, borderLeft: `4px solid #fff`}}>
              {s.basis}
            </div>
          </motion.div>
        ))}
      </div>

      {/* --- DYNAMIC CHARTS GRID --- */}
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(340px,1fr))',gap:20}}>
        <DynamicChartWidget title="Hourly Volume Trend" initialX="hour" initialY="count" initialType="Area" globalFilters={filters} />
        <DynamicChartWidget title="Risk by Category" initialX="primary_type" initialY="avg_risk" initialType="Bar" globalFilters={filters} />
        <DynamicChartWidget title="Annual Trend" initialX="year" initialY="count" initialType="Bar" globalFilters={filters} />
        <DynamicChartWidget title="Monthly Spread" initialX="month" initialY="count" initialType="Area" globalFilters={filters} />
        
        <DynamicChartWidget title="Category Breakdown" initialX="primary_type" initialY="count" initialType="Pie" globalFilters={filters} />
        <DynamicChartWidget title="Risk over Years" initialX="year" initialY="avg_risk" initialType="Line" globalFilters={filters} />
        <DynamicChartWidget title="Daily Volumes" initialX="day_of_week" initialY="count" initialType="Bar" globalFilters={filters} />
        <DynamicChartWidget title="Hourly Risk Index" initialX="hour" initialY="avg_risk" initialType="Line" globalFilters={filters} />
      </div>

      {/* --- PREDICTIVE FORECAST --- */}
      <RiskForecastWidget filters={filters} />

    </div>
  );
};

Dashboard.AreaChart = AreaChart;
Dashboard.Area = Area;
Dashboard.XAxis = XAxis;
Dashboard.YAxis = YAxis;
Dashboard.Tooltip = Tooltip;
Dashboard.ResponsiveContainer = ResponsiveContainer;

export default Dashboard;
