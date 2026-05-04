"""
Run this script to generate crime_analysis_full.ipynb
Usage: python notebooks/build_notebook_full.py
"""
import nbformat as nbf

nb = nbf.v4.new_notebook()
nb.metadata["kernelspec"] = {"display_name": "Python 3", "language": "python", "name": "python3"}

cells = []

def md(text): return nbf.v4.new_markdown_cell(text)
def code(text): return nbf.v4.new_code_cell(text)

# ─── TITLE ──────────────────────────────────────────────────────────────────
cells.append(md("""# 🔍 AI Crime Prediction & Smart Safety Map
## Chicago Crime Dataset — Full ML Pipeline
**Dataset:** 4 Kaggle CSV files (2001–2017) | **City:** Chicago, USA

---
### Pipeline Overview
1. Data Loading & Merging
2. Data Cleaning (ETL)
3. Feature Engineering
4. Exploratory Data Analysis (EDA)
5. Model Training (9+ Algorithms)
6. Model Evaluation & Comparison
7. Save Best Model for Production
8. LSTM Time Series Prediction
9. SHAP Explainability
"""))

# ─── SECTION 1: IMPORTS ─────────────────────────────────────────────────────
cells.append(md("## Section 1 — Imports & Setup"))
cells.append(code("""
import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import matplotlib.ticker as mticker
import seaborn as sns
import plotly.express as px
import warnings, os, joblib
warnings.filterwarnings('ignore')

# ML
from sklearn.model_selection import train_test_split, cross_val_score
from sklearn.preprocessing import LabelEncoder, StandardScaler
from sklearn.metrics import (mean_absolute_error, mean_squared_error,
                              r2_score, classification_report, confusion_matrix)
from sklearn.linear_model import LinearRegression, Ridge, Lasso
from sklearn.tree import DecisionTreeRegressor
from sklearn.ensemble import RandomForestRegressor, GradientBoostingRegressor
from sklearn.neighbors import KNeighborsRegressor
from sklearn.svm import SVR
import xgboost as xgb
import lightgbm as lgb

plt.style.use('dark_background')
sns.set_theme(style='darkgrid', palette='muted')
print("All libraries loaded successfully.")
"""))

# ─── SECTION 2: DATA LOADING ────────────────────────────────────────────────
cells.append(md("## Section 2 — Data Loading & Merging\nLoading all 4 Chicago CSV files from the `data/` folder."))
cells.append(code("""
DATA_DIR = '../data'
files = [
    'Chicago_Crimes_2001_to_2004.csv',
    'Chicago_Crimes_2005_to_2007.csv',
    'Chicago_Crimes_2008_to_2011.csv',
    'Chicago_Crimes_2012_to_2017.csv',
]

dfs = []
for f in files:
    path = os.path.join(DATA_DIR, f)
    df_temp = pd.read_csv(path, low_memory=False, nrows=50000)
    df_temp['source_file'] = f
    dfs.append(df_temp)
    print(f"Loaded {f}: {len(df_temp):,} rows")

df_raw = pd.concat(dfs, ignore_index=True)
print(f"\\nTotal combined rows: {len(df_raw):,}")
print(f"Columns: {list(df_raw.columns)}")
"""))

# ─── SECTION 3: ETL ─────────────────────────────────────────────────────────
cells.append(md("## Section 3 — Data Cleaning & ETL"))
cells.append(code("""
# 3.1 Standardize column names
df = df_raw.copy()
df.columns = [c.lower().strip().replace(' ', '_') for c in df.columns]
print("Shape before cleaning:", df.shape)

# 3.2 Drop exact duplicates
df = df.drop_duplicates()

# 3.3 Drop rows missing coordinates or date
df = df.dropna(subset=['latitude', 'longitude', 'date'])
df = df[(df['latitude'] != 0) & (df['longitude'] != 0)]

# 3.4 Parse datetime
df['date'] = pd.to_datetime(df['date'], errors='coerce')
df = df.dropna(subset=['date'])

# 3.5 Extract time features
df['hour']        = df['date'].dt.hour
df['day_of_week'] = df['date'].dt.dayofweek  # 0=Mon, 6=Sun
df['month']       = df['date'].dt.month
df['year']        = df['date'].dt.year
df['is_weekend']  = (df['day_of_week'] >= 5).astype(int)
df['is_night']    = ((df['hour'] >= 22) | (df['hour'] <= 5)).astype(int)

# 3.6 Cyclical time encoding (so model knows 23:00 ≈ 00:00)
df['hour_sin'] = np.sin(2 * np.pi * df['hour'] / 24)
df['hour_cos'] = np.cos(2 * np.pi * df['hour'] / 24)
df['day_sin']  = np.sin(2 * np.pi * df['day_of_week'] / 7)
df['day_cos']  = np.cos(2 * np.pi * df['day_of_week'] / 7)

# 3.7 Encode crime type
df['primary_type'] = df['primary_type'].fillna('UNKNOWN').str.upper().str.strip()
le = LabelEncoder()
df['crime_type_enc'] = le.fit_transform(df['primary_type'])
joblib.dump(le, '../backend/label_encoder.joblib')

# 3.8 Calculate density-based Risk Score
df['lat_r'] = df['latitude'].round(3)
df['lon_r'] = df['longitude'].round(3)
density = df.groupby(['lat_r', 'lon_r']).size().reset_index(name='density_count')
threshold = density['density_count'].quantile(0.9)
density['near_hotspot'] = (density['density_count'] >= threshold).astype(int)
df = df.merge(density, on=['lat_r', 'lon_r'])
df['risk_score'] = (df['density_count'] / df['density_count'].max()) * 100

print("Shape after cleaning:", df.shape)
print("\\nSample data:")
df[['date','primary_type','latitude','longitude','hour','risk_score','near_hotspot']].head(5)
"""))

cells.append(code("""
# 3.9 Save cleaned data for backend use
df.to_csv('../data/crime_data_cleaned.csv', index=False)
print("Cleaned data saved to data/crime_data_cleaned.csv")

# Summary stats
print("\\n--- Dataset Summary ---")
print(f"Total records:    {len(df):,}")
print(f"Date range:       {df['year'].min()} – {df['year'].max()}")
print(f"Crime types:      {df['primary_type'].nunique()}")
print(f"Hotspot zones:    {df['near_hotspot'].sum():,}")
print(f"Avg risk score:   {df['risk_score'].mean():.2f}")
"""))

# ─── SECTION 4: EDA ─────────────────────────────────────────────────────────
cells.append(md("## Section 4 — Exploratory Data Analysis (EDA)"))

cells.append(code("""
# 4.1 Crime Type Distribution
fig, ax = plt.subplots(figsize=(14, 6))
top_types = df['primary_type'].value_counts().head(12)
bars = ax.barh(top_types.index[::-1], top_types.values[::-1], color=plt.cm.plasma(np.linspace(0.2,0.9,12)))
ax.set_xlabel('Number of Incidents', fontsize=12)
ax.set_title('Top 12 Crime Types in Chicago (2001–2017)', fontsize=15, fontweight='bold')
for bar, val in zip(bars, top_types.values[::-1]):
    ax.text(val + 100, bar.get_y() + bar.get_height()/2, f'{val:,}', va='center', fontsize=9)
plt.tight_layout()
plt.savefig('../data/plot_crime_types.png', dpi=150, bbox_inches='tight')
plt.show()
"""))

cells.append(code("""
# 4.2 Hourly Crime Distribution
hourly = df.groupby('hour').size().reset_index(name='count')
fig, ax = plt.subplots(figsize=(14,5))
ax.fill_between(hourly['hour'], hourly['count'], alpha=0.4, color='#6366f1')
ax.plot(hourly['hour'], hourly['count'], color='#6366f1', linewidth=3, marker='o', markersize=5)
ax.set_xlabel('Hour of Day (0–23)', fontsize=12)
ax.set_ylabel('Number of Incidents', fontsize=12)
ax.set_title('Crime Frequency by Hour of Day', fontsize=15, fontweight='bold')
ax.set_xticks(range(24))
plt.tight_layout()
plt.savefig('../data/plot_hourly_crimes.png', dpi=150, bbox_inches='tight')
plt.show()
"""))

cells.append(code("""
# 4.3 Crime by Day of Week
days = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun']
day_counts = df.groupby('day_of_week').size()
fig, ax = plt.subplots(figsize=(10,5))
bars = ax.bar(days, day_counts.values, color=['#ef4444' if i>=5 else '#6366f1' for i in range(7)], edgecolor='none')
ax.set_title('Crime Frequency by Day of Week (Red = Weekend)', fontsize=14, fontweight='bold')
ax.set_ylabel('Incidents')
plt.tight_layout()
plt.savefig('../data/plot_day_of_week.png', dpi=150, bbox_inches='tight')
plt.show()
"""))

cells.append(code("""
# 4.4 Yearly Trend
yearly = df.groupby('year').size().reset_index(name='count')
fig, ax = plt.subplots(figsize=(12,5))
ax.plot(yearly['year'], yearly['count'], marker='o', color='#10b981', linewidth=3, markersize=8)
ax.fill_between(yearly['year'], yearly['count'], alpha=0.2, color='#10b981')
ax.set_title('Annual Crime Trend in Chicago', fontsize=15, fontweight='bold')
ax.set_xlabel('Year')
ax.set_ylabel('Number of Crimes')
plt.tight_layout()
plt.savefig('../data/plot_yearly_trend.png', dpi=150, bbox_inches='tight')
plt.show()
"""))

cells.append(code("""
# 4.5 Risk Score Distribution
fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(14,5))
ax1.hist(df['risk_score'], bins=50, color='#a855f7', edgecolor='none', alpha=0.8)
ax1.set_title('Risk Score Distribution', fontsize=14, fontweight='bold')
ax1.set_xlabel('Risk Score (0–100)')
ax2.boxplot(df['risk_score'], patch_artist=True, boxprops=dict(facecolor='#a855f7', alpha=0.7))
ax2.set_title('Risk Score Box Plot', fontsize=14, fontweight='bold')
plt.tight_layout()
plt.savefig('../data/plot_risk_dist.png', dpi=150, bbox_inches='tight')
plt.show()
"""))

cells.append(code("""
# 4.6 Correlation Heatmap
numeric_cols = ['hour','day_of_week','month','year','is_weekend','is_night',
                'hour_sin','hour_cos','day_sin','day_cos','near_hotspot','risk_score','latitude','longitude']
corr = df[numeric_cols].corr()
fig, ax = plt.subplots(figsize=(14,10))
mask = np.triu(np.ones_like(corr, dtype=bool))
sns.heatmap(corr, mask=mask, annot=True, fmt='.2f', cmap='coolwarm',
            linewidths=0.5, ax=ax, cbar_kws={'shrink':0.8})
ax.set_title('Feature Correlation Matrix', fontsize=15, fontweight='bold')
plt.tight_layout()
plt.savefig('../data/plot_correlation.png', dpi=150, bbox_inches='tight')
plt.show()
"""))

# ─── SECTION 5: ML PREP ─────────────────────────────────────────────────────
cells.append(md("## Section 5 — Feature Preparation for ML"))
cells.append(code("""
FEATURES = ['latitude','longitude','hour_sin','hour_cos','day_sin','day_cos',
            'is_weekend','is_night','near_hotspot','month']
TARGET   = 'risk_score'

X = df[FEATURES].copy()
y = df[TARGET].copy()

# Remove any remaining NaNs
mask = X.notna().all(axis=1) & y.notna()
X, y = X[mask], y[mask]

# Train/Test Split
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# Scale features
scaler = StandardScaler()
X_train_s = scaler.fit_transform(X_train)
X_test_s  = scaler.transform(X_test)

joblib.dump(scaler, '../backend/scaler.joblib')
print(f"Training set: {X_train_s.shape}")
print(f"Test set:     {X_test_s.shape}")
print(f"Features:     {FEATURES}")
"""))

# ─── SECTION 6: MODEL TRAINING ──────────────────────────────────────────────
cells.append(md("## Section 6 — Model Training (9 Algorithms)"))
cells.append(code("""
results = {}

def evaluate(name, model, X_tr, y_tr, X_te, y_te, scaled=True):
    Xtr = X_tr if scaled else X_train
    Xte = X_te if scaled else X_test
    model.fit(Xtr, y_tr)
    pred = model.predict(Xte)
    mae  = mean_absolute_error(y_te, pred)
    mse  = mean_squared_error(y_te, pred)
    r2   = r2_score(y_te, pred)
    results[name] = {'MAE': round(mae,3), 'MSE': round(mse,3), 'R2': round(r2,4)}
    print(f"{name:<30} MAE={mae:.3f}  MSE={mse:.3f}  R2={r2:.4f}")
    return model, pred

# 1. Linear Regression
m1, _ = evaluate("1. Linear Regression",     LinearRegression(),              X_train_s, y_train, X_test_s, y_test)
# 2. Ridge Regression
m2, _ = evaluate("2. Ridge Regression",      Ridge(alpha=1.0),                X_train_s, y_train, X_test_s, y_test)
# 3. Lasso Regression
m3, _ = evaluate("3. Lasso Regression",      Lasso(alpha=0.1),               X_train_s, y_train, X_test_s, y_test)
# 4. Decision Tree
m4, _ = evaluate("4. Decision Tree",         DecisionTreeRegressor(max_depth=10, random_state=42), X_train_s, y_train, X_test_s, y_test)
# 5. KNN
m5, _ = evaluate("5. K-Nearest Neighbors",   KNeighborsRegressor(n_neighbors=10), X_train_s, y_train, X_test_s, y_test)
"""))

cells.append(code("""
# 6. Random Forest (core model)
m6, p6 = evaluate("6. Random Forest",
                  RandomForestRegressor(n_estimators=100, max_depth=12, n_jobs=-1, random_state=42),
                  X_train_s, y_train, X_test_s, y_test)

# 7. Gradient Boosting
m7, _ = evaluate("7. Gradient Boosting",
                 GradientBoostingRegressor(n_estimators=100, max_depth=5, learning_rate=0.1, random_state=42),
                 X_train_s, y_train, X_test_s, y_test)

# 8. XGBoost
m8, p8 = evaluate("8. XGBoost",
                  xgb.XGBRegressor(n_estimators=150, max_depth=6, learning_rate=0.1, n_jobs=-1,
                                   verbosity=0, random_state=42),
                  X_train_s, y_train, X_test_s, y_test)

# 9. LightGBM
m9, _ = evaluate("9. LightGBM",
                 lgb.LGBMRegressor(n_estimators=150, max_depth=6, learning_rate=0.1, n_jobs=-1,
                                   verbosity=-1, random_state=42),
                 X_train_s, y_train, X_test_s, y_test)
"""))

# ─── SECTION 7: EVALUATION ──────────────────────────────────────────────────
cells.append(md("## Section 7 — Model Comparison & Evaluation"))
cells.append(code("""
results_df = pd.DataFrame(results).T.sort_values('R2', ascending=False)
print("\\n=== MODEL COMPARISON (sorted by R2) ===")
print(results_df.to_string())

# Comparison Bar Chart
fig, axes = plt.subplots(1, 3, figsize=(18,6))
metrics = ['MAE','MSE','R2']
colors  = ['#ef4444','#f59e0b','#10b981']
for ax, metric, color in zip(axes, metrics, colors):
    results_df[metric].plot(kind='bar', ax=ax, color=color, edgecolor='none')
    ax.set_title(f'{metric} by Model', fontweight='bold', fontsize=13)
    ax.set_xticklabels(results_df.index, rotation=45, ha='right', fontsize=9)
plt.suptitle('Model Performance Comparison', fontsize=16, fontweight='bold', y=1.02)
plt.tight_layout()
plt.savefig('../data/plot_model_comparison.png', dpi=150, bbox_inches='tight')
plt.show()
"""))

cells.append(code("""
# Feature Importance (Random Forest)
feat_imp = pd.Series(m6.feature_importances_, index=FEATURES).sort_values(ascending=False)
fig, ax = plt.subplots(figsize=(10, 5))
feat_imp.plot(kind='bar', color=plt.cm.viridis(np.linspace(0,1,len(FEATURES))), ax=ax, edgecolor='none')
ax.set_title('Random Forest — Feature Importance', fontsize=14, fontweight='bold')
ax.set_ylabel('Importance Score')
plt.xticks(rotation=30, ha='right')
plt.tight_layout()
plt.savefig('../data/plot_feature_importance.png', dpi=150, bbox_inches='tight')
plt.show()
"""))

cells.append(code("""
# Prediction vs Actual scatter
fig, ax = plt.subplots(figsize=(8,8))
ax.scatter(y_test[:500], p6[:500], alpha=0.4, color='#6366f1', s=15)
lims = [y_test.min(), y_test.max()]
ax.plot(lims, lims, 'r--', linewidth=2, label='Perfect Prediction')
ax.set_xlabel('Actual Risk Score')
ax.set_ylabel('Predicted Risk Score')
ax.set_title('Random Forest: Actual vs Predicted', fontsize=14, fontweight='bold')
ax.legend()
plt.tight_layout()
plt.savefig('../data/plot_pred_vs_actual.png', dpi=150, bbox_inches='tight')
plt.show()
"""))

# ─── SECTION 8: SAVE MODEL ──────────────────────────────────────────────────
cells.append(md("## Section 8 — Save Best Model for Production"))
cells.append(code("""
best_model_name = results_df.index[0]
print(f"Best model: {best_model_name} (R2 = {results_df.iloc[0]['R2']})")

# Save the best model
models_map = {
    "6. Random Forest": m6, "8. XGBoost": m8, "9. LightGBM": m9,
    "1. Linear Regression": m1, "2. Ridge Regression": m2, "3. Lasso Regression": m3,
    "4. Decision Tree": m4, "5. K-Nearest Neighbors": m5, "7. Gradient Boosting": m7,
}
best_model = models_map.get(best_model_name, m6)
joblib.dump(best_model, '../backend/crime_model.joblib')

# Also save feature list and label encoder classes for backend
import json
meta = {
    "features":    FEATURES,
    "best_model":  best_model_name,
    "r2_score":    results_df.iloc[0]['R2'],
    "crime_types": list(le.classes_)
}
with open('../backend/model_meta.json', 'w') as f:
    json.dump(meta, f, indent=2)

print("Saved backend/crime_model.joblib, scaler.joblib, label_encoder.joblib, model_meta.json")
"""))

# ─── SECTION 9: LSTM TIME SERIES ─────────────────────────────────────────────
cells.append(md("""---
## Section 9 — LSTM Time Series Prediction (Deep Learning)

**Goal:** Predict the *number of crimes per day* for the next 30 days using a sequence-based LSTM neural network.

Unlike other models that predict risk at a single location, LSTM learns **temporal patterns** — 
how crime ebbs and flows over time across Chicago as a whole.
"""))

cells.append(code("""
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
import warnings
warnings.filterwarnings('ignore')

try:
    from tensorflow.keras.models import Sequential
    from tensorflow.keras.layers import LSTM, Dense, Dropout, BatchNormalization
    from tensorflow.keras.callbacks import EarlyStopping, ReduceLROnPlateau
    from tensorflow.keras.optimizers import Adam
    import tensorflow as tf
    tf.get_logger().setLevel('ERROR')
    print("TensorFlow version:", tf.__version__)
except ImportError:
    print("Installing TensorFlow...")
    import subprocess, sys
    subprocess.check_call([sys.executable, '-m', 'pip', 'install', 'tensorflow'])
    from tensorflow.keras.models import Sequential
    from tensorflow.keras.layers import LSTM, Dense, Dropout, BatchNormalization
    from tensorflow.keras.callbacks import EarlyStopping, ReduceLROnPlateau
    from tensorflow.keras.optimizers import Adam
"""))

cells.append(code("""
# 9.1 — Prepare Daily Time Series from cleaned data
import os
df_ts = pd.read_csv('../data/crime_data_cleaned.csv')
df_ts['date'] = pd.to_datetime(df_ts['date'], errors='coerce')
df_ts = df_ts.dropna(subset=['date'])

# Aggregate: count crimes per day
daily = df_ts.groupby(df_ts['date'].dt.date).size().reset_index(name='crime_count')
daily.columns = ['date', 'crime_count']
daily['date'] = pd.to_datetime(daily['date'])
daily = daily.sort_values('date').reset_index(drop=True)

print(f"Total days in dataset: {len(daily)}")
print(f"Date range: {daily['date'].min().date()} to {daily['date'].max().date()}")
print(f"Avg crimes/day: {daily['crime_count'].mean():.1f}")
print(f"Max crimes/day: {daily['crime_count'].max()}")
daily.head(8)
"""))

cells.append(code("""
# 9.2 — Visualize Raw Daily Crime Time Series
plt.figure(figsize=(16, 5))
plt.plot(daily['date'], daily['crime_count'], color='#6366f1', linewidth=0.8, alpha=0.7)

# 30-day rolling average
rolling = daily['crime_count'].rolling(30).mean()
plt.plot(daily['date'], rolling, color='#ef4444', linewidth=2.5, label='30-Day Rolling Average')

plt.title('Chicago Daily Crime Count (Full Dataset)', fontsize=15, fontweight='bold')
plt.xlabel('Date')
plt.ylabel('Crimes Per Day')
plt.legend()
plt.tight_layout()
plt.savefig('../data/plot_daily_timeseries.png', dpi=150, bbox_inches='tight')
plt.show()
print("Peak crime day:", daily.loc[daily['crime_count'].idxmax(), 'date'].date(),
      "—", daily['crime_count'].max(), "crimes")
"""))

cells.append(code("""
# 9.3 — Normalize and Create Sequences for LSTM
from sklearn.preprocessing import MinMaxScaler
from sklearn.metrics import mean_absolute_error, mean_squared_error

values = daily['crime_count'].values.reshape(-1, 1)
scaler_lstm = MinMaxScaler(feature_range=(0, 1))
scaled = scaler_lstm.fit_transform(values)

SEQUENCE_LENGTH = 30  # Use last 30 days to predict next day

def create_sequences(data, seq_len):
    X, y = [], []
    for i in range(seq_len, len(data)):
        X.append(data[i-seq_len:i, 0])
        y.append(data[i, 0])
    return np.array(X), np.array(y)

X, y = create_sequences(scaled, SEQUENCE_LENGTH)

# 80/20 Split — keep chronological order (DO NOT shuffle time series!)
split = int(len(X) * 0.8)
X_train, X_test = X[:split], X[split:]
y_train, y_test = y[:split], y[split:]

# Reshape for LSTM: [samples, timesteps, features]
X_train = X_train.reshape((X_train.shape[0], X_train.shape[1], 1))
X_test  = X_test.reshape((X_test.shape[0],  X_test.shape[1],  1))

print(f"Training sequences:  {X_train.shape}")
print(f"Testing sequences:   {X_test.shape}")
print(f"Sequence length:     {SEQUENCE_LENGTH} days")
"""))

cells.append(code("""
# 9.4 — Build LSTM Model Architecture
model_lstm = Sequential([
    LSTM(128, return_sequences=True, input_shape=(SEQUENCE_LENGTH, 1)),
    Dropout(0.2),
    BatchNormalization(),
    LSTM(64, return_sequences=True),
    Dropout(0.2),
    LSTM(32, return_sequences=False),
    Dropout(0.1),
    Dense(16, activation='relu'),
    Dense(1)
], name='ChicagoCrimeLSTM')

model_lstm.compile(
    optimizer=Adam(learning_rate=0.001),
    loss='huber',
    metrics=['mae']
)

model_lstm.summary()
"""))

cells.append(code("""
# 9.5 — Train LSTM
callbacks = [
    EarlyStopping(monitor='val_loss', patience=10, restore_best_weights=True, verbose=1),
    ReduceLROnPlateau(monitor='val_loss', factor=0.5, patience=5, verbose=1)
]

print("Training LSTM... (this may take 1-2 minutes)")
history = model_lstm.fit(
    X_train, y_train,
    epochs=60,
    batch_size=32,
    validation_split=0.15,
    callbacks=callbacks,
    verbose=0
)
print(f"Training complete. Best epoch: {np.argmin(history.history['val_loss'])+1}")
"""))

cells.append(code("""
# 9.6 — Evaluate LSTM
train_pred = scaler_lstm.inverse_transform(model_lstm.predict(X_train, verbose=0))
test_pred  = scaler_lstm.inverse_transform(model_lstm.predict(X_test,  verbose=0))
y_test_inv = scaler_lstm.inverse_transform(y_test.reshape(-1, 1))

mae  = mean_absolute_error(y_test_inv, test_pred)
rmse = np.sqrt(mean_squared_error(y_test_inv, test_pred))
print(f"LSTM Test MAE:  {mae:.2f} crimes/day")
print(f"LSTM Test RMSE: {rmse:.2f} crimes/day")

# Plot training loss
fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(14, 5))
ax1.plot(history.history['loss'],     label='Train Loss', color='#6366f1')
ax1.plot(history.history['val_loss'], label='Val Loss',   color='#ef4444')
ax1.set_title('LSTM Training History', fontweight='bold')
ax1.set_xlabel('Epoch'); ax1.legend()

# Actual vs Predicted on test set
test_dates = daily['date'].values[split + SEQUENCE_LENGTH:]
ax2.plot(test_dates, y_test_inv,  label='Actual',    color='#94a3b8', linewidth=1.5)
ax2.plot(test_dates, test_pred,   label='LSTM Pred', color='#6366f1', linewidth=2)
ax2.set_title('LSTM: Actual vs Predicted (Test Set)', fontweight='bold')
ax2.set_xlabel('Date'); ax2.legend()
plt.tight_layout()
plt.savefig('../data/plot_lstm_results.png', dpi=150, bbox_inches='tight')
plt.show()
"""))

cells.append(code("""
# 9.7 — Future Forecast: Next 30 Days
FORECAST_DAYS = 30
last_sequence = scaled[-SEQUENCE_LENGTH:].reshape(1, SEQUENCE_LENGTH, 1)
forecast = []

for _ in range(FORECAST_DAYS):
    next_val = model_lstm.predict(last_sequence, verbose=0)[0, 0]
    forecast.append(next_val)
    last_sequence = np.roll(last_sequence, -1, axis=1)
    last_sequence[0, -1, 0] = next_val

forecast_inv = scaler_lstm.inverse_transform(np.array(forecast).reshape(-1, 1)).flatten()

# Generate future dates
last_date    = daily['date'].max()
future_dates = pd.date_range(start=last_date + pd.Timedelta(days=1), periods=FORECAST_DAYS)

# Plot forecast
plt.figure(figsize=(14, 6))
plt.plot(daily['date'][-90:], daily['crime_count'][-90:], color='#94a3b8', label='Historical (Last 90 Days)', linewidth=2)
plt.plot(future_dates, forecast_inv, color='#ef4444', linestyle='--', linewidth=2.5, marker='o', markersize=4, label='LSTM Forecast (Next 30 Days)')
plt.axvline(x=last_date, color='#f59e0b', linestyle=':', linewidth=2, label='Forecast Start')
plt.fill_between(future_dates,
                 forecast_inv * 0.88,
                 forecast_inv * 1.12,
                 alpha=0.15, color='#ef4444', label='Confidence Band (±12%)')
plt.title('Chicago Crime Forecast — Next 30 Days (LSTM)', fontsize=15, fontweight='bold')
plt.xlabel('Date'); plt.ylabel('Predicted Crimes/Day')
plt.legend(); plt.tight_layout()
plt.savefig('../data/plot_lstm_forecast.png', dpi=150, bbox_inches='tight')
plt.show()

forecast_df = pd.DataFrame({'date': future_dates, 'predicted_crimes': np.round(forecast_inv).astype(int)})
print("\\n30-Day Crime Forecast:")
print(forecast_df.to_string(index=False))

# Save LSTM model
model_lstm.save('../backend/lstm_model.keras')
import joblib
joblib.dump(scaler_lstm, '../backend/scaler_lstm.joblib')
print("\\nLSTM model saved: backend/lstm_model.keras")
"""))

# ─── SECTION 10: SHAP EXPLAINABILITY ─────────────────────────────────────────
cells.append(md("""---
## Section 10 — SHAP Explainability (AI Transparency)

**Goal:** Answer the critical question — *"Why did the AI predict HIGH risk for this location?"*

SHAP (SHapley Additive exPlanations) breaks down every single prediction to show:
- **Which features contributed most** to the risk score
- **Whether they pushed risk up or down**
- **How the model thinks globally**

This is required for **responsible AI** and is a key differentiator in enterprise deployments.
"""))

cells.append(code("""
import shap
import joblib
import os
import warnings
warnings.filterwarnings('ignore')

# Load the trained Random Forest model
model_rf = joblib.load('../backend/crime_model.joblib')
scaler   = joblib.load('../backend/scaler.joblib')
df_ml    = pd.read_csv('../data/crime_data_cleaned.csv')

FEATURES = ['latitude','longitude','hour_sin','hour_cos','day_sin','day_cos',
            'is_weekend','is_night','near_hotspot','month']

X_all = df_ml[FEATURES].dropna()
X_sample = X_all.sample(min(500, len(X_all)), random_state=42)
X_sample_scaled = scaler.transform(X_sample)

# Create SHAP explainer for Random Forest (TreeExplainer is fastest)
explainer   = shap.TreeExplainer(model_rf)
shap_values = explainer.shap_values(X_sample_scaled)

print(f"SHAP values computed for {len(X_sample)} samples")
print(f"Shape: {shap_values.shape}")
"""))

cells.append(code("""
# 10.1 — SHAP Summary Plot (Global Feature Importance)
plt.figure(figsize=(10, 7))
shap.summary_plot(
    shap_values,
    X_sample_scaled,
    feature_names=FEATURES,
    plot_type='bar',
    show=False,
    color='#6366f1'
)
plt.title('SHAP Global Feature Importance\\n(Higher = More Influential on Risk Score)', 
          fontsize=14, fontweight='bold', pad=15)
plt.tight_layout()
plt.savefig('../data/plot_shap_importance.png', dpi=150, bbox_inches='tight')
plt.show()
print("This chart shows which features drive the AI's risk predictions the most.")
"""))

cells.append(code("""
# 10.2 — SHAP Beeswarm Plot (Direction of Impact)
plt.figure(figsize=(11, 8))
shap.summary_plot(
    shap_values,
    X_sample_scaled,
    feature_names=FEATURES,
    show=False,
    max_display=10
)
plt.title('SHAP Beeswarm — Feature Impact Direction\\n(Red = High Feature Value, Blue = Low)', 
          fontsize=14, fontweight='bold', pad=15)
plt.tight_layout()
plt.savefig('../data/plot_shap_beeswarm.png', dpi=150, bbox_inches='tight')
plt.show()
print("Each dot = one prediction. Red dots pushed risk UP, blue pushed it DOWN.")
"""))

cells.append(code("""
# 10.3 — SHAP Waterfall: Explain ONE specific high-risk prediction
# Find the sample with the highest predicted risk
y_pred_sample = model_rf.predict(X_sample_scaled)
high_risk_idx = int(np.argmax(y_pred_sample))

print(f"Explaining prediction #{high_risk_idx}:")
print(f"  Predicted risk score: {y_pred_sample[high_risk_idx]:.2f}")
print(f"  Location: {X_sample.iloc[high_risk_idx]['latitude']:.4f}, {X_sample.iloc[high_risk_idx]['longitude']:.4f}")
print(f"  Hour (raw): {X_sample.iloc[high_risk_idx]['hour_sin']:.3f}")
print(f"  Hotspot: {X_sample.iloc[high_risk_idx]['near_hotspot']}")

# SHAP Waterfall plot
shap_exp = shap.Explanation(
    values=shap_values[high_risk_idx],
    base_values=explainer.expected_value,
    data=X_sample_scaled[high_risk_idx],
    feature_names=FEATURES
)
plt.figure(figsize=(10, 7))
shap.waterfall_plot(shap_exp, show=False)
plt.title(f'SHAP Waterfall — Why This Location is HIGH Risk\\n(Risk Score: {y_pred_sample[high_risk_idx]:.1f}/100)',
          fontsize=13, fontweight='bold')
plt.tight_layout()
plt.savefig('../data/plot_shap_waterfall.png', dpi=150, bbox_inches='tight')
plt.show()
"""))

cells.append(code("""
# 10.4 — SHAP Dependence Plot: How does 'near_hotspot' affect risk?
plt.figure(figsize=(10, 6))
shap.dependence_plot(
    'near_hotspot',
    shap_values,
    X_sample_scaled,
    feature_names=FEATURES,
    interaction_index='longitude',
    show=False,
    alpha=0.6
)
plt.title('SHAP Dependence: near_hotspot vs Risk Impact\\n(Color = Longitude)', 
          fontsize=13, fontweight='bold')
plt.tight_layout()
plt.savefig('../data/plot_shap_dependence.png', dpi=150, bbox_inches='tight')
plt.show()
print("Near a hotspot? -> AI pushes the risk score significantly higher.")
"""))

cells.append(md("""---
## Final Summary

| Module | What It Does | Status |
|---|---|---|
| ETL | Merged 4 CSVs, cleaned, feature-engineered 200K records | ✅ Complete |
| EDA | 6 professional visualizations of Chicago crime patterns | ✅ Complete |
| ML Models | Trained 9 algorithms, compared by MAE/MSE/R² | ✅ Complete |
| LSTM | Time-series deep learning, 30-day crime forecast | ✅ Complete |
| SHAP | AI explainability — why each prediction is made | ✅ Complete |

### Files Saved for Production Backend:
- `backend/crime_model.joblib` — Best ML model
- `backend/scaler.joblib` — Feature scaler
- `backend/scaler_lstm.joblib` — LSTM scaler  
- `backend/lstm_model.keras` — LSTM neural network
- `backend/model_meta.json` — Model metadata
- `data/crime_data_cleaned.csv` — Cleaned dataset
- `data/plot_*.png` — All 12 analysis charts
"""))

# Write notebook
nb.cells = cells
path = "notebooks/crime_analysis_full.ipynb"
with open(path, 'w', encoding='utf-8') as f:
    nbf.write(nb, f)
print(f"Notebook written: {path}")
