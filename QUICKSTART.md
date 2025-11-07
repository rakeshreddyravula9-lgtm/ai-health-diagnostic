# Quick Start Guide

## 🚀 Push to GitHub

1. **Create repository on GitHub:**
   - Go to: https://github.com/new
   - Name: `ai-health-diagnostic`
   - Description: `AI-powered healthcare diagnostic system with risk assessments and symptom checker`
   - Visibility: **Public**
   - Don't initialize with anything
   - Click "Create repository"

2. **Push your code:**
   ```bash
   cd /home/rakesh/projects/ai-health-diagnostic
   git push -u origin main
   ```

## 🏃 Running Locally

### 1. Setup Virtual Environment
```bash
cd /home/rakesh/projects/ai-health-diagnostic
python3 -m venv venv
source venv/bin/activate
```

### 2. Install Dependencies
```bash
pip install -r requirements.txt
```

### 3. Start Backend
```bash
cd backend
python app.py
```

### 4. Open Frontend
Open `frontend/index.html` in browser or:
```bash
cd frontend
python -m http.server 8000
```
Visit: http://localhost:8000

## 🧪 Test the Application

1. **Symptom Checker**: Select symptoms and analyze
2. **Diabetes Risk**: Enter health metrics
3. **Heart Risk**: Complete cardiovascular assessment
4. **BMI**: Calculate body mass index

## ✅ You're Done!

Repository: https://github.com/rakeshreddyravula9-lgtm/ai-health-diagnostic

### For Your Resume

**AI Health Diagnostic System**

Full-stack healthcare web application featuring ML-based disease risk assessment, symptom checker, and personalized health recommendations.

**Tech**: Python, Flask, Machine Learning, Healthcare AI, HTML/CSS/JavaScript, RESTful API
