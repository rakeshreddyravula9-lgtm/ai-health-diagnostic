# 🏥 AI Health Diagnostic System

A comprehensive AI-powered healthcare web application that provides disease risk assessments, symptom analysis, and personalized health recommendations using machine learning algorithms.

![Python](https://img.shields.io/badge/Python-3.8+-blue.svg)
![Flask](https://img.shields.io/badge/Flask-3.0.0-green.svg)
![ML](https://img.shields.io/badge/ML-Scikit--Learn-orange.svg)
![Healthcare](https://img.shields.io/badge/Domain-Healthcare-red.svg)

## 🌟 Features

### 🔍 Symptom Checker
- Analyze symptoms to identify possible health conditions
- 30+ common symptoms database
- 8 disease categories with confidence scoring
- Interactive symptom selection

### 🩺 Diabetes Risk Assessment
- Calculate diabetes risk based on clinical parameters
- BMI integration
- Blood glucose and insulin level analysis
- Personalized prevention recommendations

### ❤️ Heart Disease Risk Calculator
- Cardiovascular health risk evaluation
- Cholesterol and blood pressure analysis
- Lifestyle factor consideration (smoking, exercise)
- Evidence-based risk stratification

### ⚖️ BMI Calculator
- Body Mass Index calculation
- Health category classification
- Personalized weight management recommendations
- Risk level assessment

## 🎯 Healthcare Impact

This system helps:
- **Patients**: Early detection of potential health risks
- **Healthcare Providers**: Preliminary screening tool
- **Preventive Care**: Proactive health management
- **Health Education**: Understanding disease risk factors

## 🛠️ Tech Stack

### Backend
- **Flask** - Python web framework
- **Scikit-learn** - Machine learning models
- **NumPy/Pandas** - Data processing
- **Flask-CORS** - API security

### Frontend
- **HTML5** - Structure
- **CSS3** - Modern medical-themed UI
- **Vanilla JavaScript** - Interactive features
- **Responsive Design** - Mobile-friendly

### Machine Learning
- **Risk Scoring Algorithms** - Clinical parameter-based
- **Symptom Matching** - Pattern recognition
- **Classification Models** - Disease prediction
- **Statistical Analysis** - Health metrics

## 📁 Project Structure

```
ai-health-diagnostic/
├── backend/
│   ├── app.py              # Flask API server
│   ├── models/             # ML models
│   ├── utils/              # Utility functions
│   └── data/               # Medical data
├── frontend/
│   ├── index.html          # Main interface
│   ├── css/
│   │   └── style.css       # Healthcare UI
│   └── js/
│       └── app.js          # Frontend logic
├── datasets/               # Medical datasets
├── requirements.txt        # Python dependencies
├── README.md
└── .gitignore
```

## 🚀 Getting Started

### Prerequisites

- Python 3.8 or higher
- pip (Python package manager)
- Web browser (Chrome, Firefox, Safari)

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/rakeshreddyravula9-lgtm/ai-health-diagnostic.git
cd ai-health-diagnostic
```

2. **Create virtual environment**
```bash
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\\Scripts\\activate
```

3. **Install dependencies**
```bash
pip install -r requirements.txt
```

### Running the Application

1. **Start the backend server**
```bash
cd backend
python app.py
```
Server will run on `http://localhost:5000`

2. **Open the frontend**
```bash
cd frontend
python -m http.server 8000
```
Visit `http://localhost:8000` in your browser

Or simply open `frontend/index.html` directly in your browser.

## 📖 API Documentation

### Base URL
```
http://localhost:5000
```

### Endpoints

#### 1. Health Check
```http
GET /api/health
```

#### 2. Diabetes Risk Assessment
```http
POST /api/diabetes-risk
Content-Type: application/json

{
  "age": 45,
  "bmi": 28.5,
  "glucose": 120,
  "blood_pressure": 130,
  "insulin": 85
}
```

**Response:**
```json
{
  "risk_score": 65,
  "risk_level": "Medium",
  "recommendations": [...]
}
```

#### 3. Heart Disease Risk
```http
POST /api/heart-risk
Content-Type: application/json

{
  "age": 55,
  "cholesterol": 220,
  "blood_pressure": 140,
  "smoking": true,
  "exercise": false
}
```

#### 4. Symptom Checker
```http
POST /api/symptom-checker
Content-Type: application/json

{
  "symptoms": ["Chest pain", "Shortness of breath", "Fatigue"]
}
```

#### 5. BMI Calculator
```http
POST /api/bmi
Content-Type: application/json

{
  "weight": 75,
  "height": 1.75
}
```

#### 6. Get Diseases Database
```http
GET /api/diseases
```

## 💡 Usage Guide

### Symptom Checker
1. Select symptoms from the list or add custom ones
2. Click "Analyze Symptoms"
3. View possible conditions with confidence scores
4. Review matched symptoms for each condition

### Diabetes Risk
1. Enter age, weight, and height
2. Provide blood glucose level
3. Enter blood pressure (systolic)
4. Input insulin level
5. Get risk score and recommendations

### Heart Risk
1. Enter age and cholesterol level
2. Provide blood pressure reading
3. Indicate smoking status
4. Specify exercise habits
5. Receive cardiovascular risk assessment

### BMI Calculation
1. Enter weight (kg) and height (cm)
2. Get BMI value and category
3. View health risk level
4. Follow personalized recommendations

## 🎨 Screenshots

*(Add screenshots of your application)*

## 📊 Risk Assessment Methodology

### Diabetes Risk Calculation
- **Age Factor**: Higher risk after 45
- **BMI**: Obesity indicator
- **Glucose**: Fasting blood sugar levels
- **Blood Pressure**: Hypertension correlation
- **Insulin**: Insulin resistance marker

### Heart Disease Risk
- **Age**: Cardiovascular aging
- **Cholesterol**: LDL levels
- **Blood Pressure**: Hypertension
- **Lifestyle**: Smoking, exercise habits

### Risk Levels
- **Low Risk**: 0-40 score
- **Medium Risk**: 41-70 score  
- **High Risk**: 71-100 score

## ⚠️ Medical Disclaimer

**IMPORTANT**: This application is for educational and informational purposes only. It does NOT provide medical advice, diagnosis, or treatment. 

- Always consult qualified healthcare professionals
- Do not rely solely on this tool for medical decisions
- Seek immediate medical attention for emergencies
- This is not a substitute for professional medical care

## 🔒 Privacy & Security

- No data is stored on servers
- All calculations done in real-time
- No personal health information is saved
- Client-side encryption recommended for production

## 🚢 Deployment

### Heroku Deployment

```bash
# Create Procfile
echo "web: gunicorn backend.app:app" > Procfile

# Deploy
heroku create ai-health-diagnostic
git push heroku main
```

### Docker Deployment

```dockerfile
FROM python:3.9
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
EXPOSE 5000
CMD ["python", "backend/app.py"]
```

## 🤝 Contributing

Contributions welcome! Please:
1. Fork the repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Open Pull Request

## 📝 License

MIT License - see [LICENSE](LICENSE) file

## 👨‍💻 Author

**Rakesh Reddy Ravula**
- GitHub: [@rakeshreddyravula9-lgtm](https://github.com/rakeshreddyravula9-lgtm)
- Email: rakeshreddyravula9@gmail.com

## 🙏 Acknowledgments

- Medical data sources and research papers
- Healthcare API standards
- Open-source medical datasets
- Flask and Python communities

## 📈 Future Enhancements

- [ ] Integration with wearable devices
- [ ] Machine learning model training on larger datasets
- [ ] Multi-language support
- [ ] Telemedicine integration
- [ ] Electronic Health Record (EHR) compatibility
- [ ] Advanced disease prediction models
- [ ] Medication interaction checker
- [ ] Mental health assessment
- [ ] Nutrition and diet planner
- [ ] Exercise recommendation engine

## 🐛 Known Issues

None currently. Report issues on GitHub.

## 📚 References

- World Health Organization (WHO) guidelines
- American Diabetes Association standards
- American Heart Association recommendations
- Medical literature and research

## 📞 Support

For support:
- Email: rakeshreddyravula9@gmail.com
- Issues: [GitHub Issues](https://github.com/rakeshreddyravula9-lgtm/ai-health-diagnostic/issues)

---

⭐️ Star this repository if you find it helpful!

**Remember**: Always consult healthcare professionals for medical advice.
