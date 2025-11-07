from flask import Flask, request, jsonify
from flask_cors import CORS
import numpy as np
import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import StandardScaler
import joblib
import os
from datetime import datetime
import json

app = Flask(__name__)
CORS(app)

# Disease symptom mapping
DISEASES = {
    'diabetes': ['Increased thirst', 'Frequent urination', 'Extreme hunger', 'Unexplained weight loss', 
                 'Fatigue', 'Blurred vision', 'Slow-healing sores', 'Frequent infections'],
    'heart_disease': ['Chest pain', 'Shortness of breath', 'Pain in neck/jaw/throat', 'Pain in arms/back',
                      'Fatigue', 'Dizziness', 'Rapid heartbeat', 'Swelling in legs/feet'],
    'diabetes_type2': ['Increased thirst', 'Frequent urination', 'Increased hunger', 'Weight loss',
                       'Fatigue', 'Blurred vision', 'Slow healing', 'Tingling in hands/feet'],
    'hypertension': ['Headaches', 'Shortness of breath', 'Nosebleeds', 'Flushing', 'Dizziness',
                     'Chest pain', 'Visual changes', 'Blood in urine'],
    'asthma': ['Shortness of breath', 'Chest tightness', 'Wheezing', 'Coughing', 'Trouble sleeping',
               'Rapid breathing', 'Fatigue', 'Anxiety'],
    'pneumonia': ['Chest pain', 'Cough with phlegm', 'Fatigue', 'Fever', 'Sweating', 'Chills',
                  'Nausea', 'Shortness of breath'],
    'migraine': ['Severe headache', 'Nausea', 'Vomiting', 'Sensitivity to light', 'Sensitivity to sound',
                 'Visual disturbances', 'Dizziness', 'Fatigue'],
    'arthritis': ['Joint pain', 'Stiffness', 'Swelling', 'Redness', 'Decreased range of motion',
                  'Fatigue', 'Fever', 'Weight loss']
}

# Sample health risk calculator
def calculate_diabetes_risk(age, bmi, glucose, blood_pressure, insulin):
    """Calculate diabetes risk score"""
    risk_score = 0
    
    # Age factor
    if age > 45:
        risk_score += 20
    elif age > 35:
        risk_score += 10
    
    # BMI factor
    if bmi > 30:
        risk_score += 30
    elif bmi > 25:
        risk_score += 15
    
    # Glucose factor
    if glucose > 140:
        risk_score += 35
    elif glucose > 100:
        risk_score += 20
    
    # Blood pressure factor
    if blood_pressure > 140:
        risk_score += 10
    
    # Insulin factor
    if insulin > 100:
        risk_score += 5
    
    risk_level = 'Low'
    if risk_score > 70:
        risk_level = 'High'
    elif risk_score > 40:
        risk_level = 'Medium'
    
    return {
        'risk_score': min(risk_score, 100),
        'risk_level': risk_level,
        'recommendations': get_diabetes_recommendations(risk_level)
    }

def calculate_heart_risk(age, cholesterol, blood_pressure, smoking, exercise):
    """Calculate heart disease risk"""
    risk_score = 0
    
    # Age factor
    if age > 55:
        risk_score += 25
    elif age > 45:
        risk_score += 15
    
    # Cholesterol factor
    if cholesterol > 240:
        risk_score += 30
    elif cholesterol > 200:
        risk_score += 15
    
    # Blood pressure factor
    if blood_pressure > 140:
        risk_score += 20
    elif blood_pressure > 120:
        risk_score += 10
    
    # Lifestyle factors
    if smoking:
        risk_score += 20
    
    if not exercise:
        risk_score += 10
    
    risk_level = 'Low'
    if risk_score > 70:
        risk_level = 'High'
    elif risk_score > 40:
        risk_level = 'Medium'
    
    return {
        'risk_score': min(risk_score, 100),
        'risk_level': risk_level,
        'recommendations': get_heart_recommendations(risk_level)
    }

def get_diabetes_recommendations(risk_level):
    """Get personalized diabetes recommendations"""
    if risk_level == 'High':
        return [
            'Consult a healthcare provider immediately',
            'Monitor blood glucose regularly',
            'Follow a low-carb, high-fiber diet',
            'Exercise for at least 30 minutes daily',
            'Maintain healthy body weight',
            'Avoid sugary drinks and processed foods'
        ]
    elif risk_level == 'Medium':
        return [
            'Schedule a check-up with your doctor',
            'Adopt a balanced, healthy diet',
            'Increase physical activity',
            'Monitor your weight',
            'Reduce sugar intake'
        ]
    else:
        return [
            'Maintain healthy lifestyle habits',
            'Regular health check-ups',
            'Balanced diet and exercise',
            'Stay hydrated'
        ]

def get_heart_recommendations(risk_level):
    """Get personalized heart health recommendations"""
    if risk_level == 'High':
        return [
            'Seek immediate medical consultation',
            'Monitor blood pressure daily',
            'Follow heart-healthy diet (low sodium, low fat)',
            'Take prescribed medications regularly',
            'Quit smoking immediately',
            'Manage stress through relaxation techniques',
            'Regular cardiovascular exercise'
        ]
    elif risk_level == 'Medium':
        return [
            'Schedule regular check-ups',
            'Reduce sodium and saturated fat intake',
            'Exercise regularly (cardio + strength)',
            'Maintain healthy weight',
            'Limit alcohol consumption',
            'Manage stress levels'
        ]
    else:
        return [
            'Continue healthy lifestyle',
            'Regular exercise',
            'Balanced diet',
            'Annual health screenings'
        ]

def analyze_symptoms(symptoms):
    """Analyze symptoms and suggest possible conditions"""
    symptom_list = [s.strip().lower() for s in symptoms]
    possible_diseases = []
    
    for disease, disease_symptoms in DISEASES.items():
        disease_symptoms_lower = [s.lower() for s in disease_symptoms]
        matches = sum(1 for s in symptom_list if any(ds in s or s in ds for ds in disease_symptoms_lower))
        
        if matches > 0:
            confidence = (matches / len(disease_symptoms)) * 100
            possible_diseases.append({
                'disease': disease.replace('_', ' ').title(),
                'confidence': round(confidence, 2),
                'matched_symptoms': matches,
                'total_symptoms': len(disease_symptoms)
            })
    
    # Sort by confidence
    possible_diseases.sort(key=lambda x: x['confidence'], reverse=True)
    
    return possible_diseases[:5]  # Return top 5

@app.route('/')
def home():
    return jsonify({
        "message": "AI Health Diagnostic System API",
        "version": "1.0",
        "endpoints": {
            "/api/health": "GET - Health check",
            "/api/diabetes-risk": "POST - Calculate diabetes risk",
            "/api/heart-risk": "POST - Calculate heart disease risk",
            "/api/symptom-checker": "POST - Analyze symptoms",
            "/api/diseases": "GET - Get all diseases info",
            "/api/bmi": "POST - Calculate BMI"
        }
    })

@app.route('/api/health')
def health_check():
    return jsonify({
        "status": "healthy",
        "timestamp": datetime.now().isoformat(),
        "available_models": ["diabetes_risk", "heart_risk", "symptom_checker", "bmi_calculator"]
    })

@app.route('/api/diabetes-risk', methods=['POST'])
def diabetes_risk():
    try:
        data = request.get_json()
        
        age = float(data.get('age', 0))
        bmi = float(data.get('bmi', 0))
        glucose = float(data.get('glucose', 0))
        blood_pressure = float(data.get('blood_pressure', 0))
        insulin = float(data.get('insulin', 0))
        
        if age <= 0 or bmi <= 0:
            return jsonify({"error": "Invalid input values"}), 400
        
        result = calculate_diabetes_risk(age, bmi, glucose, blood_pressure, insulin)
        result['timestamp'] = datetime.now().isoformat()
        result['input_data'] = {
            'age': age,
            'bmi': bmi,
            'glucose': glucose,
            'blood_pressure': blood_pressure,
            'insulin': insulin
        }
        
        return jsonify(result), 200
        
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/heart-risk', methods=['POST'])
def heart_risk():
    try:
        data = request.get_json()
        
        age = float(data.get('age', 0))
        cholesterol = float(data.get('cholesterol', 0))
        blood_pressure = float(data.get('blood_pressure', 0))
        smoking = data.get('smoking', False)
        exercise = data.get('exercise', True)
        
        if age <= 0:
            return jsonify({"error": "Invalid age"}), 400
        
        result = calculate_heart_risk(age, cholesterol, blood_pressure, smoking, exercise)
        result['timestamp'] = datetime.now().isoformat()
        result['input_data'] = {
            'age': age,
            'cholesterol': cholesterol,
            'blood_pressure': blood_pressure,
            'smoking': smoking,
            'exercise': exercise
        }
        
        return jsonify(result), 200
        
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/symptom-checker', methods=['POST'])
def symptom_checker():
    try:
        data = request.get_json()
        symptoms = data.get('symptoms', [])
        
        if not symptoms or len(symptoms) == 0:
            return jsonify({"error": "No symptoms provided"}), 400
        
        results = analyze_symptoms(symptoms)
        
        return jsonify({
            "symptoms_analyzed": len(symptoms),
            "possible_conditions": results,
            "disclaimer": "This is not a medical diagnosis. Please consult a healthcare professional.",
            "timestamp": datetime.now().isoformat()
        }), 200
        
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/diseases', methods=['GET'])
def get_diseases():
    diseases_info = []
    for disease, symptoms in DISEASES.items():
        diseases_info.append({
            'name': disease.replace('_', ' ').title(),
            'symptoms': symptoms,
            'symptom_count': len(symptoms)
        })
    
    return jsonify({
        "total_diseases": len(diseases_info),
        "diseases": diseases_info
    })

@app.route('/api/bmi', methods=['POST'])
def calculate_bmi():
    try:
        data = request.get_json()
        weight = float(data.get('weight', 0))  # in kg
        height = float(data.get('height', 0))  # in meters
        
        if weight <= 0 or height <= 0:
            return jsonify({"error": "Invalid weight or height"}), 400
        
        bmi = weight / (height ** 2)
        
        category = ''
        risk = ''
        recommendations = []
        
        if bmi < 18.5:
            category = 'Underweight'
            risk = 'Low to Moderate'
            recommendations = [
                'Increase caloric intake with nutritious foods',
                'Consult a nutritionist',
                'Include protein-rich foods',
                'Regular strength training'
            ]
        elif 18.5 <= bmi < 25:
            category = 'Normal weight'
            risk = 'Low'
            recommendations = [
                'Maintain current healthy habits',
                'Regular exercise',
                'Balanced diet',
                'Stay hydrated'
            ]
        elif 25 <= bmi < 30:
            category = 'Overweight'
            risk = 'Moderate'
            recommendations = [
                'Reduce caloric intake gradually',
                'Increase physical activity',
                'Focus on whole foods',
                'Monitor portion sizes',
                'Consult healthcare provider'
            ]
        else:
            category = 'Obese'
            risk = 'High'
            recommendations = [
                'Consult healthcare provider immediately',
                'Create structured weight loss plan',
                'Regular exercise (start slowly)',
                'Dietary modifications',
                'Consider professional support'
            ]
        
        return jsonify({
            "bmi": round(bmi, 2),
            "category": category,
            "health_risk": risk,
            "recommendations": recommendations,
            "weight_kg": weight,
            "height_m": height,
            "timestamp": datetime.now().isoformat()
        }), 200
        
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    print("=" * 60)
    print("AI Health Diagnostic System - API Server")
    print("=" * 60)
    print("Available Features:")
    print("  - Diabetes Risk Assessment")
    print("  - Heart Disease Risk Assessment")
    print("  - Symptom Checker")
    print("  - BMI Calculator")
    print("=" * 60)
    print("Server starting on http://localhost:5000")
    print("=" * 60)
    app.run(debug=True, host='0.0.0.0', port=5000)
