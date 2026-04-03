from flask import Flask, request, jsonify
import pickle
import string

app = Flask(__name__)

# Load model and vectorizer
model = pickle.load(open("model.pkl", "rb"))
vectorizer = pickle.load(open("vectorizer.pkl", "rb"))

# Clean text function
def clean_text(text):
    text = text.lower()
    text = text.translate(str.maketrans('', '', string.punctuation))
    return text

@app.route("/")
def home():
    return "Fake News Detection API is running 🚀"

@app.route("/predict", methods=["POST"])
def predict():
    data = request.get_json()
    
    text = data["text"]
    cleaned = clean_text(text)
    
    vectorized = vectorizer.transform([cleaned])
    probability = model.predict_proba(vectorized)[0]
    confidence = max(probability) * 100

    result = "REAL" if model.predict(vectorized)[0] == 1 else "FAKE"

    return jsonify({"prediction": result, "confidence": confidence})

if __name__ == "__main__":
    app.run(debug=True)