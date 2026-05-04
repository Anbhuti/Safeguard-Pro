"""Run after the notebook to generate analytics_cache.json for instant loading."""
import pandas as pd, json, os, sys

DATA  = os.path.join(os.path.dirname(__file__), '..', 'data', 'crime_data_cleaned.csv')
OUT   = os.path.join(os.path.dirname(__file__), '..', 'data', 'analytics_cache.json')

if not os.path.exists(DATA):
    print("ERROR: crime_data_cleaned.csv not found. Run the notebook first.")
    sys.exit(1)

df = pd.read_csv(DATA)
print(f"Loaded {len(df):,} records for analytics.")

result = {
    "total_incidents": len(df),
    "crime_types":     df['primary_type'].value_counts().head(10).to_dict(),
    "hourly_trends":   {str(k): int(v) for k,v in df.groupby('hour').size().items()},
    "daily_trends":    {str(k): int(v) for k,v in df.groupby('day_of_week').size().items()},
    "monthly_trends":  {str(k): int(v) for k,v in df.groupby('month').size().items()},
    "yearly_trends":   {str(k): int(v) for k,v in df.groupby('year').size().items()},
    "avg_risk":        round(float(df['risk_score'].mean()), 2),
    "hotspot_count":   int(df['near_hotspot'].sum())
}

with open(OUT, 'w') as f:
    json.dump(result, f, indent=2)
print(f"Analytics cache saved: {OUT}")
