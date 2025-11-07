// API Configuration
const API_URL = 'http://localhost:5000';

// Common symptoms
const COMMON_SYMPTOMS = [
    'Fever', 'Cough', 'Fatigue', 'Headache', 'Nausea', 'Dizziness',
    'Chest pain', 'Shortness of breath', 'Sore throat', 'Body aches',
    'Chills', 'Sweating', 'Loss of appetite', 'Weight loss',
    'Abdominal pain', 'Diarrhea', 'Constipation', 'Vomiting',
    'Blurred vision', 'Increased thirst', 'Frequent urination',
    'Joint pain', 'Muscle weakness', 'Rapid heartbeat', 'Swelling',
    'Skin rash', 'Wheezing', 'Confusion', 'Anxiety', 'Insomnia'
];

let selectedSymptoms = [];

// Tab switching
document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
        
        btn.classList.add('active');
        const tabId = btn.getAttribute('data-tab');
        document.getElementById(`${tabId}-tab`).classList.add('active');
    });
});

// Utility functions
function showLoading() {
    document.getElementById('loading').style.display = 'flex';
}

function hideLoading() {
    document.getElementById('loading').style.display = 'none';
}

// Initialize symptom list
function initializeSymptoms() {
    const symptomList = document.getElementById('symptomList');
    symptomList.innerHTML = '';
    
    COMMON_SYMPTOMS.forEach(symptom => {
        const div = document.createElement('div');
        div.className = 'symptom-item';
        div.textContent = symptom;
        div.onclick = () => toggleSymptom(symptom, div);
        symptomList.appendChild(div);
    });
}

function toggleSymptom(symptom, element) {
    if (selectedSymptoms.includes(symptom)) {
        selectedSymptoms = selectedSymptoms.filter(s => s !== symptom);
        element.classList.remove('selected');
    } else {
        selectedSymptoms.push(symptom);
        element.classList.add('selected');
    }
    updateSelectedSymptoms();
}

function addCustomSymptom() {
    const input = document.getElementById('customSymptom');
    const symptom = input.value.trim();
    
    if (symptom && !selectedSymptoms.includes(symptom)) {
        selectedSymptoms.push(symptom);
        updateSelectedSymptoms();
        input.value = '';
    }
}

function removeSymptom(symptom) {
    selectedSymptoms = selectedSymptoms.filter(s => s !== symptom);
    updateSelectedSymptoms();
    
    // Update UI
    document.querySelectorAll('.symptom-item').forEach(item => {
        if (item.textContent === symptom) {
            item.classList.remove('selected');
        }
    });
}

function updateSelectedSymptoms() {
    const selectedList = document.getElementById('selectedList');
    const heading = document.querySelector('.selected-symptoms h3');
    heading.textContent = `Selected Symptoms (${selectedSymptoms.length})`;
    
    selectedList.innerHTML = '';
    selectedSymptoms.forEach(symptom => {
        const chip = document.createElement('div');
        chip.className = 'selected-chip';
        chip.innerHTML = `
            ${symptom}
            <button onclick="removeSymptom('${symptom}')">×</button>
        `;
        selectedList.appendChild(chip);
    });
}

// Symptom Checker
document.getElementById('analyzeSymptoms').addEventListener('click', async () => {
    if (selectedSymptoms.length === 0) {
        alert('Please select at least one symptom');
        return;
    }
    
    showLoading();
    
    try {
        const response = await fetch(`${API_URL}/api/symptom-checker`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ symptoms: selectedSymptoms })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            displaySymptomResults(data);
        } else {
            throw new Error(data.error || 'Analysis failed');
        }
    } catch (error) {
        alert('Error: ' + error.message + '\\n\\nMake sure the backend server is running!');
    } finally {
        hideLoading();
    }
});

function displaySymptomResults(data) {
    const resultsDiv = document.getElementById('symptomResults');
    
    let html = '<h3>🎯 Analysis Results</h3>';
    html += `<p>Based on ${data.symptoms_analyzed} symptoms analyzed</p>`;
    
    if (data.possible_conditions && data.possible_conditions.length > 0) {
        html += '<div class="diseases-list">';
        data.possible_conditions.forEach(disease => {
            html += `
                <div class="disease-card">
                    <h4>${disease.disease}</h4>
                    <p>Matched ${disease.matched_symptoms} out of ${disease.total_symptoms} symptoms</p>
                    <div class="confidence-bar">
                        <div class="confidence-fill" style="width: ${disease.confidence}%">
                            ${disease.confidence.toFixed(1)}%
                        </div>
                    </div>
                </div>
            `;
        });
        html += '</div>';
    } else {
        html += '<p>No matching conditions found. Please consult a healthcare professional.</p>';
    }
    
    html += `<p class="disclaimer-text" style="margin-top: 20px; font-style: italic; color: #64748b;">
        ${data.disclaimer}
    </p>`;
    
    resultsDiv.innerHTML = html;
    resultsDiv.style.display = 'block';
}

// Diabetes Risk Assessment
document.getElementById('diabetesForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    showLoading();
    
    try {
        const formData = new FormData(e.target);
        const weight = parseFloat(formData.get('weight'));
        const height = parseFloat(formData.get('height')) / 100; // Convert to meters
        const bmi = weight / (height * height);
        
        const data = {
            age: parseFloat(formData.get('age')),
            bmi: bmi,
            glucose: parseFloat(formData.get('glucose')),
            blood_pressure: parseFloat(formData.get('blood_pressure')),
            insulin: parseFloat(formData.get('insulin'))
        };
        
        const response = await fetch(`${API_URL}/api/diabetes-risk`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data)
        });
        
        const result = await response.json();
        
        if (response.ok) {
            displayDiabetesResults(result);
        } else {
            throw new Error(result.error || 'Assessment failed');
        }
    } catch (error) {
        alert('Error: ' + error.message);
    } finally {
        hideLoading();
    }
});

function displayDiabetesResults(data) {
    const resultsDiv = document.getElementById('diabetesResults');
    const riskClass = data.risk_level.toLowerCase();
    
    let html = `
        <div class="risk-score ${riskClass}">
            <h3>${data.risk_level} Risk</h3>
            <div class="score">${data.risk_score}%</div>
            <p>Diabetes Risk Score</p>
        </div>
    `;
    
    html += `
        <div class="recommendations">
            <h4>📋 Recommendations</h4>
            <ul>
                ${data.recommendations.map(rec => `<li>${rec}</li>`).join('')}
            </ul>
        </div>
    `;
    
    html += `
        <div style="margin-top: 20px; padding: 15px; background: white; border-radius: 10px;">
            <h4 style="margin-bottom: 10px;">Your Input Data:</h4>
            <p><strong>Age:</strong> ${data.input_data.age} years</p>
            <p><strong>BMI:</strong> ${data.input_data.bmi.toFixed(2)}</p>
            <p><strong>Glucose:</strong> ${data.input_data.glucose} mg/dL</p>
            <p><strong>Blood Pressure:</strong> ${data.input_data.blood_pressure} mmHg</p>
            <p><strong>Insulin:</strong> ${data.input_data.insulin} μU/mL</p>
        </div>
    `;
    
    resultsDiv.innerHTML = html;
    resultsDiv.style.display = 'block';
}

// Heart Risk Assessment
document.getElementById('heartForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    showLoading();
    
    try {
        const formData = new FormData(e.target);
        const data = {
            age: parseFloat(formData.get('age')),
            cholesterol: parseFloat(formData.get('cholesterol')),
            blood_pressure: parseFloat(formData.get('blood_pressure')),
            smoking: formData.get('smoking') === 'on',
            exercise: formData.get('exercise') === 'on'
        };
        
        const response = await fetch(`${API_URL}/api/heart-risk`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data)
        });
        
        const result = await response.json();
        
        if (response.ok) {
            displayHeartResults(result);
        } else {
            throw new Error(result.error || 'Assessment failed');
        }
    } catch (error) {
        alert('Error: ' + error.message);
    } finally {
        hideLoading();
    }
});

function displayHeartResults(data) {
    const resultsDiv = document.getElementById('heartResults');
    const riskClass = data.risk_level.toLowerCase();
    
    let html = `
        <div class="risk-score ${riskClass}">
            <h3>${data.risk_level} Risk</h3>
            <div class="score">${data.risk_score}%</div>
            <p>Heart Disease Risk Score</p>
        </div>
    `;
    
    html += `
        <div class="recommendations">
            <h4>❤️ Heart Health Recommendations</h4>
            <ul>
                ${data.recommendations.map(rec => `<li>${rec}</li>`).join('')}
            </ul>
        </div>
    `;
    
    html += `
        <div style="margin-top: 20px; padding: 15px; background: white; border-radius: 10px;">
            <h4 style="margin-bottom: 10px;">Your Input Data:</h4>
            <p><strong>Age:</strong> ${data.input_data.age} years</p>
            <p><strong>Cholesterol:</strong> ${data.input_data.cholesterol} mg/dL</p>
            <p><strong>Blood Pressure:</strong> ${data.input_data.blood_pressure} mmHg</p>
            <p><strong>Smoking:</strong> ${data.input_data.smoking ? 'Yes' : 'No'}</p>
            <p><strong>Regular Exercise:</strong> ${data.input_data.exercise ? 'Yes' : 'No'}</p>
        </div>
    `;
    
    resultsDiv.innerHTML = html;
    resultsDiv.style.display = 'block';
}

// BMI Calculator
document.getElementById('bmiForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    showLoading();
    
    try {
        const formData = new FormData(e.target);
        const data = {
            weight: parseFloat(formData.get('weight')),
            height: parseFloat(formData.get('height')) / 100 // Convert to meters
        };
        
        const response = await fetch(`${API_URL}/api/bmi`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data)
        });
        
        const result = await response.json();
        
        if (response.ok) {
            displayBMIResults(result);
        } else {
            throw new Error(result.error || 'Calculation failed');
        }
    } catch (error) {
        alert('Error: ' + error.message);
    } finally {
        hideLoading();
    }
});

function displayBMIResults(data) {
    const resultsDiv = document.getElementById('bmiResults');
    
    let categoryClass = '';
    if (data.bmi < 18.5) categoryClass = 'underweight';
    else if (data.bmi < 25) categoryClass = 'normal';
    else if (data.bmi < 30) categoryClass = 'overweight';
    else categoryClass = 'obese';
    
    let html = `
        <div class="risk-score ${categoryClass}">
            <h3>${data.category}</h3>
            <div class="score">${data.bmi}</div>
            <p>Body Mass Index</p>
            <p style="margin-top: 10px; font-size: 1.1rem;">Health Risk: ${data.health_risk}</p>
        </div>
    `;
    
    html += `
        <div class="recommendations">
            <h4>💪 Health Recommendations</h4>
            <ul>
                ${data.recommendations.map(rec => `<li>${rec}</li>`).join('')}
            </ul>
        </div>
    `;
    
    resultsDiv.innerHTML = html;
    resultsDiv.style.display = 'block';
}

// Check API health on load
async function checkAPIHealth() {
    try {
        const response = await fetch(`${API_URL}/api/health`);
        if (response.ok) {
            console.log('✅ Backend API is running');
        }
    } catch (error) {
        console.warn('⚠️ Backend API is not responding');
        setTimeout(() => {
            alert('Backend server is not running!\\n\\nPlease start it with:\\ncd backend && python app.py');
        }, 1000);
    }
}

// Initialize
initializeSymptoms();
checkAPIHealth();
