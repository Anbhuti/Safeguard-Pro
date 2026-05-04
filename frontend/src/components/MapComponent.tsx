import React, { useState, useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import type { Incident, HazardPin, FleetMember } from '../api';

interface Props {
  center: [number, number];
  incidents: Incident[];
  routes?: { path: [number,number][]; type: string }[];
  userLocation: [number, number] | null;
  destLocation: [number, number] | null;
  selectedLocation?: [number, number] | null;
  onMapClick: (lat: number, lon: number) => void;
  hazardPins?: HazardPin[];
  safeHavens?: { name: string; lat: number; lon: number; type: string }[];
}

const MapComponent: React.FC<Props> = ({ center, incidents, routes, userLocation, destLocation, selectedLocation, onMapClick, hazardPins, safeHavens }) => {
  const [mapReady, setMapReady] = useState(false);
  const mapRef     = useRef<L.Map | null>(null);
  const divRef     = useRef<HTMLDivElement>(null);
  const markersRef = useRef<L.LayerGroup | null>(null);
  const routeLayerRef = useRef<L.LayerGroup | null>(null);
  const userRef    = useRef<L.Marker | null>(null);
  const destRef    = useRef<L.Marker | null>(null);
  const selectedRef= useRef<L.Marker | null>(null);
  const hazardLayerRef = useRef<L.LayerGroup | null>(null);
  const safeHavenLayerRef = useRef<L.LayerGroup | null>(null);
  const clickRef   = useRef(onMapClick);

  useEffect(() => { clickRef.current = onMapClick; }, [onMapClick]);

  useEffect(() => {
    if (!divRef.current || mapRef.current) return;
    const map = L.map(divRef.current, { zoomControl: false }).setView(center, 13);
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      attribution: '© OpenStreetMap, CARTO', maxZoom: 19
    }).addTo(map);
    L.control.zoom({ position: 'bottomright' }).addTo(map);
    map.on('click', e => clickRef.current(e.latlng.lat, e.latlng.lng));
    markersRef.current = L.layerGroup().addTo(map);
    routeLayerRef.current = L.layerGroup().addTo(map);
    hazardLayerRef.current = L.layerGroup().addTo(map);
    safeHavenLayerRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;
    setMapReady(true);
    return () => { map.remove(); mapRef.current = null; setMapReady(false); };
  }, [center]);

  useEffect(() => {
    if (!markersRef.current || !mapReady) return;
    markersRef.current.clearLayers();
    incidents.slice(0, 500).forEach(inc => {
      const color = inc.risk_score > 65 ? '#ef4444' : inc.risk_score > 35 ? '#f59e0b' : '#10b981';
      L.circleMarker([inc.latitude, inc.longitude], {
        radius: 4, fillColor: color, color: 'transparent', fillOpacity: 0.5
      }).bindPopup(`
        <div style="color: #1e293b; font-family: 'Outfit', sans-serif; min-width: 220px; padding: 4px;">
          <div style="font-size: 10px; font-weight: 800; color: #94a3b8; text-transform: uppercase; margin-bottom: 4px; letter-spacing: 0.05em;">Intelligence Report</div>
          <div style="font-size: 16px; font-weight: 900; color: #0f172a; margin-bottom: 8px; display: flex; align-items: center; gap: 8px;">
            <span style="width: 10px; height: 10px; background: ${color}; border-radius: 50%;"></span>
            ${inc.primary_type}
          </div>
          
          <div style="background: ${color}10; border: 1px solid ${color}30; padding: 12px; border-radius: 12px; margin-bottom: 12px;">
            <div style="font-size: 13px; font-weight: 900; color: ${color}; text-transform: uppercase;">
              ${inc.risk_score > 70 ? '⚠️ High Activity Zone' : inc.risk_score > 30 ? '⚖️ Moderate Risk' : '✅ Historically Safer'}
            </div>
            <div style="font-size: 11px; color: #64748b; margin-top: 4px; line-height: 1.4;">
              ${inc.risk_score > 70 ? `High concentration: <b>${inc.incident_count}</b> reports in this block.` : inc.risk_score > 30 ? `Moderate activity: <b>${inc.incident_count}</b> past incidents.` : `Quieter area: Only <b>${inc.incident_count || 0}</b> reports found.`}
            </div>
          </div>

          <div style="margin-top: 12px; padding: 12px; background: #f8fafc; border-radius: 12px; border: 1px solid #e2e8f0;">
            <div style="font-size: 10px; font-weight: 900; color: #0ea5e9; text-transform: uppercase; margin-bottom: 6px;">🛡️ Recommended Safety Tip</div>
            <div style="font-size: 12px; color: #475569; line-height: 1.4; font-weight: 600;">
              ${
                inc.primary_type.includes('THEFT') || inc.primary_type.includes('ROBBERY') || inc.primary_type.includes('BURGLARY')
                  ? 'Keep your phone and valuables hidden. Don\'t get distracted while walking.'
                : inc.primary_type.includes('BATTERY') || inc.primary_type.includes('ASSAULT')
                  ? 'Stay in well-lit areas and avoid walking alone in this block after dark.'
                : inc.primary_type.includes('MOTOR')
                  ? 'Ensure your vehicle is double-locked and avoid parking in dark, isolated spots.'
                : inc.primary_type.includes('NARCOTICS') || inc.primary_type.includes('WEAPONS')
                  ? 'Stay on main roads and avoid loitering or stopping for long in this area.'
                : 'Maintain 360° awareness of your surroundings and stick to visible paths.'
              }
            </div>
          </div>
        </div>
      `).addTo(markersRef.current!);
    });
  }, [incidents, mapReady]);

  useEffect(() => {
    if (!routeLayerRef.current || !mapReady) return;
    routeLayerRef.current.clearLayers();
    if (routes && routes.length > 0) {
      routes.forEach(r => {
        const color = r.type === 'Safe Path' ? '#10b981' : '#ef4444';
        const dash = r.type === 'Safe Path' ? '0' : '5,10';
        L.polyline(r.path, { color, weight: 6, dashArray: dash, opacity: 0.8 }).addTo(routeLayerRef.current!);
      });
    }
  }, [routes, mapReady]);

  useEffect(() => {
    if (!mapRef.current) return;
    userRef.current?.remove();
    if (userLocation) {
      const icon = L.divIcon({ className: '', html: `<div style="width:12px;height:12px;background:#6366f1;border-radius:50%;border:2px solid #fff;box-shadow:0 0 8px #6366f1"></div>`, iconAnchor:[6,6] });
      userRef.current = L.marker(userLocation, { icon }).addTo(mapRef.current);
    }
  }, [userLocation]);

  useEffect(() => {
    if (!mapRef.current) return;
    destRef.current?.remove();
    if (destLocation) {
      const icon = L.divIcon({ className: '', html: `<div style="width:12px;height:12px;background:#f59e0b;border-radius:50%;border:2px solid #fff;box-shadow:0 0 8px #f59e0b"></div>`, iconAnchor:[6,6] });
      destRef.current = L.marker(destLocation, { icon }).addTo(mapRef.current);
    }
  }, [destLocation]);

  useEffect(() => {
    if (!mapRef.current) return;
    selectedRef.current?.remove();
    if (selectedLocation) {
      const icon = L.divIcon({ className: '', html: `<div style="width:16px;height:16px;border:3px solid #0ea5e9;border-radius:50%;background:rgba(14,165,233,0.3);box-shadow:0 0 15px #0ea5e9"></div>`, iconAnchor:[8,8] });
      selectedRef.current = L.marker(selectedLocation, { icon }).addTo(mapRef.current);
    }
  }, [selectedLocation]);

  useEffect(() => {
    if (!hazardLayerRef.current || !mapReady) return;
    hazardLayerRef.current.clearLayers();
    if (hazardPins) {
      hazardPins.forEach(hp => {
        const icon = L.divIcon({ className: '', html: `<div style="width:18px;height:18px;background:#ef4444;border-radius:4px;border:2px solid #fff;box-shadow:0 0 12px #ef4444;display:flex;align-items:center;justify-content:center;font-size:12px;color:#fff;font-weight:bold;">!</div>`, iconAnchor:[9,9] });
        L.marker([hp.latitude, hp.longitude], { icon }).bindPopup(`<div style="color:#000"><b>HAZARD: ${hp.type}</b><br>${hp.description}</div>`).addTo(hazardLayerRef.current!);
      });
    }
  }, [hazardPins, mapReady]);

  useEffect(() => {
    if (!safeHavenLayerRef.current || !mapReady) return;
    safeHavenLayerRef.current.clearLayers();
    if (safeHavens) {
      safeHavens.forEach(sh => {
        const color = sh.type === 'Police' ? '#0ea5e9' : sh.type === 'Hospital' ? '#10b981' : '#f59e0b';
        const icon = L.divIcon({ 
          className: '', 
          html: `<div style="width:24px;height:24px;background:${color};border-radius:50%;border:3px solid #fff;box-shadow:0 0 15px ${color};display:flex;align-items:center;justify-content:center;font-size:10px;color:#fff;font-weight:900;">${sh.type[0]}</div>`, 
          iconAnchor:[12,12] 
        });
        L.marker([sh.lat, sh.lon], { icon }).bindPopup(`
          <div style="color: #1e293b; font-family: 'Outfit', sans-serif; min-width: 180px; padding: 4px;">
            <div style="font-size: 10px; font-weight: 800; color: ${color}; text-transform: uppercase; margin-bottom: 4px;">Verified Safe Haven</div>
            <div style="font-size: 14px; font-weight: 900; color: #0f172a; margin-bottom: 4px;">${sh.name}</div>
            <div style="font-size: 11px; color: #64748b; font-weight: 600;">Classification: ${sh.type} Facility</div>
          </div>
        `).addTo(safeHavenLayerRef.current!);
      });
    }
  }, [safeHavens, mapReady]);

  return <div ref={divRef} style={{ width:'100%', height:'100%', outline:'none' }} />;
};

export default MapComponent;
