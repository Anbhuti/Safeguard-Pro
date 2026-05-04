const BASE = 'http://localhost:8000';

export interface Prediction {
  risk_score: number;
  category:   'Low' | 'Medium' | 'High';
  description: string;
  factors:    { near_hotspot: boolean; is_night: boolean; is_weekend: boolean; hour: number };
  error?:     string;
}

export interface User { name: string; email: string; }
export interface Incident { latitude: number; longitude: number; risk_score: number; primary_type: string; hour: number; incident_count?: number; }
export interface Analytics { total_incidents:number; crime_types:Record<string,number>; hourly_trends:Record<string,number>; yearly_trends:Record<string,number>; avg_risk:number; hotspot_count:number; }
export interface Contact  { name:string; email:string; }
export interface RouteRes { 
  routes: {
    path: [number, number][];
    distance_km: number;
    safety_score: number;
    reason: string;
    type: 'Safe Path' | 'Alert Path';
  }[];
}
export interface SOSRes   { alert_id:string; dispatched:{email:string;delivered:boolean}[]; timestamp:string; }

export interface HazardPin { latitude: number; longitude: number; type: string; description: string; timestamp?: string; }
export interface FleetMember { vehicle_id: string; latitude: number; longitude: number; status: string; last_updated?: string; }
export interface PropertyValuation { long_term_risk_score: number; total_historical_incidents: number; radius_km: number; top_crime_types: Record<string, number>; valuation_index: number; }
export interface ShiftRecommendation { requested_shift: { start: string; end: string; avg_risk: number }; recommended_shift: { start: string; end: string; avg_risk: number }; improvement_pct: number; }

export interface AnalyticsFilters {
  years?: number[];
  crime_types?: string[];
  is_weekend?: number | null;
  is_night?: number | null;
}

export interface AnalyticsKPI {
  total_incidents: number;
  avg_risk: number;
  hotspots: number;
  peak_hour: string;
  top_crime: string;
  safety_index: number;
}

export interface AnalyticsFilterOptions {
  years: number[];
  crime_types: string[];
}

const handleRes = async (r: Response) => {
  const data = await r.json();
  if (!r.ok) throw new Error(data.detail || 'Request failed');
  return data;
};

const get  = (u:string) => fetch(BASE+u).then(handleRes);
const post = (u:string,b:any) => fetch(BASE+u,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b)}).then(handleRes);

export const api = {
  predict:       (lat:number,lon:number,hour?:number,day?:number,month?:number): Promise<Prediction> =>
                   post('/predict',{latitude:lat,longitude:lon,hour,day,month}),
  historicalLookup: (lat:number, lon:number): Promise<any> => get(`/historical-lookup?lat=${lat}&lon=${lon}`),
  mapData:       (): Promise<Incident[]>  => get('/map-data'),
  analytics:     (): Promise<Analytics>   => get('/analytics'),
  getFilters:    (): Promise<AnalyticsFilterOptions> => get('/analytics/filters'),
  getKPIs:       (filters: AnalyticsFilters): Promise<AnalyticsKPI> => post('/analytics/kpi', filters),
  getForecast:   (filters: AnalyticsFilters): Promise<any[]> => post('/analytics/forecast', filters),
  queryAnalytics:(filters: AnalyticsFilters, x_axis: string, y_axis: string): Promise<{x: string|number, y: number}[]> => 
                   post('/analytics/query', {filters, x_axis, y_axis}),
  exportAnalytics:(filters: AnalyticsFilters): Promise<{csv: string, count: number}> =>
                   post('/analytics/export', filters),
  route:         (sLat:number,sLon:number,eLat:number,eLon:number): Promise<RouteRes> =>
                   post('/route',{start_lat:sLat,start_lon:sLon,end_lat:eLat,end_lon:eLon}),
  
  signup:        (name:string,email:string,password:string) => post('/auth/signup',{name,email,password}),
  verifyOTP:     (email:string,otp:string)  => post('/auth/verify',{email,otp}),
  login:         (email:string,password:string) => post('/auth/login',{email,password}),
  
  saveContacts:  (email:string, contacts:Contact[]) => post('/contacts',{user_email:email, contacts}),
  getContacts:   (email:string):Promise<Contact[]>  => get(`/contacts?user_email=${encodeURIComponent(email)}`),
  
  sendSOS:       (lat:number,lon:number,emails:string[],name:string,userEmail?:string): Promise<SOSRes> =>
                   post('/alert/sos',{latitude:lat,longitude:lon,relative_emails:emails,user_name:name,user_email:userEmail}),
  voiceAlert:    (lat:number,lon:number,transcript:string,emails:string[],name:string,userEmail?:string): Promise<any> =>
                   post('/alert/voice',{latitude:lat,longitude:lon,transcript,relative_emails:emails,user_name:name,user_email:userEmail}),
  sirenAlert:    (lat:number,lon:number,emails:string[],name:string,userEmail?:string): Promise<any> =>
                   post('/alert/siren',{latitude:lat,longitude:lon,relative_emails:emails,user_name:name,user_email:userEmail}),
  getAuditLogs:  (email:string): Promise<any[]> => get(`/audit-logs?user_email=${encodeURIComponent(email)}`),
  
  dropHazard:    (lat:number,lon:number,type:string,desc:string) => post('/enterprise/hazard',{latitude:lat,longitude:lon,type,description:desc}),
  getHazards:    (): Promise<HazardPin[]> => get('/enterprise/hazards'),
  updateFleet:   (id:string,lat:number,lon:number,status:string) => post('/enterprise/fleet/update',{vehicle_id:id,latitude:lat,longitude:lon,status}),
  getFleet:      (): Promise<FleetMember[]> => get('/enterprise/fleet'),
  valuation:     (lat:number,lon:number,radius:number=2.0): Promise<PropertyValuation> => post('/enterprise/valuation',{latitude:lat,longitude:lon,radius_km:radius}),
  shiftOptimize: (lat:number,lon:number,start:number,duration:number): Promise<ShiftRecommendation> => post('/enterprise/shift-optimizer',{latitude:lat,longitude:lon,start_hour:start,duration}),
  getSystemHealth:(): Promise<any> => get('/system/health'),
  translate:     (text:string, source:string, target:string): Promise<{translatedText:string}> =>
                   post('/translate',{text,source,target}),
  getPredictionTrend:(lat:number,lon:number,hour?:number,day?:number,month?:number): Promise<any[]> =>
                   post('/predict/trend',{latitude:lat,longitude:lon,hour,day,month}),
  getSafeHavens: (): Promise<any[]> => get('/map/safe-havens'),
};
