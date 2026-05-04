# 🛡️ SafeGuard Pro: AI Crime Prediction & Safety Map

![SafeGuard Pro Banner](https://img.shields.io/badge/AI-Crime_Prediction-blueviolet?style=for-the-badge&logo=ai)
![FastAPI](https://img.shields.io/badge/FastAPI-005571?style=for-the-badge&logo=fastapi)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)

**SafeGuard Pro** is a state-of-the-art AI-driven Crime Prediction and Safety Mapping platform. It utilizes advanced machine learning (Random Forest, XGBoost) and deep learning (LSTM) to forecast urban risks in real-time, providing users with safe routing, emergency SOS dispatch, and a comprehensive intelligence dashboard for urban safety.

## ✨ Key Features

### 🧠 AI-Driven Intelligence
- **Risk Prediction Engine**: Real-time crime forecasting using Random Forest and XGBoost ensembles.
- **Temporal Forecasting**: Time-series analysis (LSTM) to predict safety trends over 24-hour cycles.
- **AI Explainability**: Transparency in risk scoring via SHAP analysis.

### 🗺️ Interactive Safety Ecosystem
- **Dynamic Safety Map**: Real-time heatmap of historical incident density and projected risk zones.
- **Smart Routing**: OSRM-powered routing that calculates the "Safest Path" instead of just the "Fastest Path."
- **Safe Havens**: Instant identification of nearby Police Stations, Hospitals, and Fire Stations.

### 🚨 Emergency Response Suite
- **Tactical SOS**: One-tap emergency dispatch to trusted contacts with live GPS coordinates.
- **Panic Siren & Strobe**: Visual and auditory deterrents for immediate threats.
- **AI Voice Shield**: Voice-activated emergency triggers for hands-free assistance.

---

## 🛠️ Technical Stack

- **Backend**: FastAPI (Python), SQLAlchemy, SQLite.
- **ML/AI**: Scikit-learn, XGBoost, TensorFlow (Keras), Pandas, NumPy.
- **Frontend**: React.js, Vite, Tailwind CSS, Framer Motion.
- **Mapping**: Leaflet.js, OpenStreetMap (OSRM).

---

## 🏗️ Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/amitsomvanshii/AI-Crime-Prediction-and-Safety-Map.git
cd AI-Crime-Prediction-and-Safety-Map
```

### 2. Backend Setup
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

### 3. Frontend Setup
```bash
cd ../frontend
npm install
npm run dev
```

---

## 🛡️ Security & Privacy
- **OTP Authentication**: Secure user verification via automated email codes.
- **Local Data Processing**: ML models run server-side to ensure user location privacy.

## 📄 License
This project is licensed under the MIT License.
