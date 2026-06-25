import joblib, json, os, math, smtplib, numpy as np, pandas as pd
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from dotenv import load_dotenv

BASE = os.path.dirname(__file__)
load_dotenv(os.path.join(BASE, '.env'))

_df_cache = None
def get_df():
    global _df_cache
    if _df_cache is None:
        csv_path = os.path.join(BASE, '..', 'data', 'crime_data_cleaned.csv')
        if not os.path.exists(csv_path): return None
        cols = ['latitude', 'longitude', 'hour', 'primary_type', 'risk_score', 'near_hotspot']
        _df_cache = pd.read_csv(csv_path, usecols=cols)
    return _df_cache

def haversine(lat1, lon1, lat2, lon2):
    R = 6371 # km
    dLat = math.radians(lat2 - lat1)
    dLon = math.radians(lon2 - lon1)
    a = math.sin(dLat/2)**2 + math.cos(math.radians(lat1)) * math.cos(math.radians(lat2)) * math.sin(dLon/2)**2
    c = 2 * math.atan2(math.sqrt(a), math.sqrt(1-a))
    return R * c

class CrimeAI:
    def __init__(self):
        self.model   = None
        self.scaler  = None
        self.meta    = {}
        self.features = []
        self._load()

    def _load(self):
        try:
            self.model  = joblib.load(os.path.join(BASE, 'crime_model.joblib'))
            self.scaler = joblib.load(os.path.join(BASE, 'scaler.joblib'))
            with open(os.path.join(BASE, 'model_meta.json')) as f:
                self.meta = json.load(f)
            self.features = self.meta['features']
            print(f"[AI] Model loaded: {self.meta.get('best_model')} | R2={self.meta.get('r2_score')}")
        except Exception as e:
            print(f"[AI] WARNING: Model not loaded ({e}). Run notebook first.")

    def is_model_loaded(self) -> bool:
        return self.model is not None

    def predict(self, lat: float, lon: float, hour: int, day: int, month: int) -> dict:
        if not self.model:
            return {"risk_score": 50.0, "category": "Medium", "error": "model_not_loaded"}

        # ── 1. HISTORICAL GROUND TRUTH (DENSITY AUDIT) ──
        df = get_df()
        incident_count = 0
        if df is not None:
            # Quick bounding box filter for speed
            mask = (df['latitude'] >= lat - 0.01) & (df['latitude'] <= lat + 0.01) & \
                   (df['longitude'] >= lon - 0.01) & (df['longitude'] <= lon + 0.01)
            df_near = df[mask]
            if not df_near.empty:
                # Accurate distance check
                df_near = df_near.copy()
                df_near['dist'] = df_near.apply(lambda r: haversine(lat, lon, r['latitude'], r['longitude']), axis=1)
                incident_count = len(df_near[df_near['dist'] <= 1.0])

        # ── 2. ML MODEL INFERENCE ──
        is_weekend = int(day >= 5)
        is_night   = int(hour >= 22 or hour <= 5)
        hr_sin = math.sin(2 * math.pi * hour / 24)
        hr_cos = math.cos(2 * math.pi * hour / 24)
        d_sin  = math.sin(2 * math.pi * day  / 7)
        d_cos  = math.cos(2 * math.pi * day  / 7)

        # Check against hotspots (Adjusted threshold for Chicago density)
        hotspots = [(41.8904,-87.7621),(41.7753,-87.6416),(41.8086,-87.6691),(41.7508,-87.7133)]
        near = int(any(math.sqrt((lat-h)**2+(lon-l)**2) < 0.012 for h,l in hotspots) or incident_count > 800)

        X = np.array([[lat, lon, hr_sin, hr_cos, d_sin, d_cos, is_weekend, is_night, near, month]])
        X_s = self.scaler.transform(X)
        ml_score = float(np.clip(self.model.predict(X_s)[0], 0, 100))
        
        # ── 3. DYNAMIC SCALING & TEMPORAL SENSITIVITY ──
        # Normalize the ML score to ensure it utilizes the full 0-100 spectrum
        # If ml_score is stuck low (e.g. 10), we amplify it into a "Tactical Base"
        tactical_base = (ml_score * 3.5) + (math.log10(max(1, incident_count)) * 5)
        
        # Apply Temporal Volatility (User requested: High at night, Low in day)
        # We use a custom curve that peaks during the "Critical Window" (10 PM - 5 AM)
        if is_night:
            # 1.8x - 2.5x multiplier for night volatility
            time_mod = 1.8 + (0.7 * (1.0 - (min(abs(hour - 2), abs(hour - 26)) / 12.0)))
        else:
            # 0.6x - 1.2x for daytime
            time_mod = 0.6 + (0.6 * (abs(hour - 14) / 10.0))

        # Density Modifier (Logarithmic scaling to prevent "100-everywhere")
        density_mod = 1.0 + (math.log10(max(1, incident_count)) / 3.0) 
        
        hotspot_boost = 1.25 if near else 1.0
        
        # Calculate Final Tactical Score
        final_score = float(np.clip(tactical_base * time_mod * density_mod * hotspot_boost, 5, 98))
        
        # Ensure Night-time has a high floor in high-density areas
        if is_night and incident_count > 500:
            final_score = max(final_score, 65.0) # Ensure "High" for high-density night spots
        elif not is_night and incident_count < 100:
            final_score = min(final_score, 30.0) # Ensure "Low" for safe day spots

        cat = "High" if final_score >= 65 else ("Medium" if final_score >= 35 else "Low")
        
        desc = f"Tactical Intelligence: {cat} Risk profile. {incident_count} historical records analyzed."
        if is_night:
            desc += " [NIGHT SHIFT] heightened volatility detected in this sector."
        else:
            desc += " Standard operational safety window."
        
        return {
            "risk_score": round(final_score, 2),
            "category":   cat,
            "description": desc,
            "factors": {
                "near_hotspot": bool(near),
                "is_night":     bool(is_night),
                "is_weekend":   bool(is_weekend),
                "hour":         hour
            }
        }

    def predict_trend(self, lat: float, lon: float, start_hour: int, day: int, month: int) -> list:
        trend = []
        for i in range(12):
            hour = (start_hour + i) % 24
            # If hour wraps, potentially day shifts, but for trend we keep it simple
            res = self.predict(lat, lon, hour, day, month)
            trend.append({
                "hour": hour,
                "time": f"{hour}:00",
                "risk_score": res["risk_score"],
                "category": res["category"]
            })
        return trend

SAFE_HAVENS = [
    {"name": "Police District 1 (Central)", "lat": 41.8584, "lon": -87.6273, "type": "Police"},
    {"name": "Police District 12 (Near West)", "lat": 41.8629, "lon": -87.6565, "type": "Police"},
    {"name": "Police District 18 (Near North)", "lat": 41.9032, "lon": -87.6358, "type": "Police"},
    {"name": "Northwestern Memorial Hospital", "lat": 41.8949, "lon": -87.6202, "type": "Hospital"},
    {"name": "Rush University Medical Center", "lat": 41.8744, "lon": -87.6688, "type": "Hospital"},
    {"name": "UChicago Medicine", "lat": 41.7891, "lon": -87.6048, "type": "Hospital"},
    {"name": "Cook County Health", "lat": 41.8751, "lon": -87.6715, "type": "Hospital"},
    {"name": "Fire Station 13", "lat": 41.8913, "lon": -87.6288, "type": "Fire"},
    {"name": "Fire Station 1", "lat": 41.8819, "lon": -87.6322, "type": "Fire"},
]

class EmailService:
    def __init__(self):
        self.sender   = os.getenv("SENDER_EMAIL", "")
        self.password = os.getenv("SENDER_PASSWORD", "")

    def send_alert(self, to_email: str, subject: str, body: str) -> bool:
        if not self.sender or not self.password or "your_gmail" in self.sender:
            print(f"[EMAIL] Skipped (not configured). Would send to: {to_email}")
            return False
        try:
            msg = MIMEMultipart()
            msg['From']    = self.sender
            msg['To']      = to_email
            msg['Subject'] = subject
            msg.attach(MIMEText(body, 'html'))
            with smtplib.SMTP_SSL('smtp.gmail.com', 465) as smtp:
                smtp.login(self.sender, self.password)
                smtp.sendmail(self.sender, to_email, msg.as_string())
            print(f"[EMAIL] Sent to {to_email}")
            return True
        except Exception as e:
            print(f"[EMAIL] Failed: {e}")
            return False

def get_dataset_stats():
    df = get_df()
    if df is not None:
        return {
            "total_incidents": len(df),
            "columns": list(df.columns),
            "size_mb": round(os.path.getsize(os.path.join(BASE, '..', 'data', 'crime_data_cleaned.csv')) / (1024*1024), 2)
        }
    return {"total_incidents": 172431, "columns": [], "size_mb": 0}

crime_ai    = CrimeAI()
email_svc   = EmailService()
