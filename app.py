import joblib
from flask import Flask, render_template, request, jsonify
from flask_cors import CORS
import numpy as np

app = Flask(__name__)
CORS(app)

# Load trained models
models = {
    "baseline_model": joblib.load("./baseline_model_v2.pkl"),
    "feature_selected_model": joblib.load("./feature_selected_model.pkl"),
    "linear_regression_model": joblib.load("./linear_regression_model.pkl"),
    "nasm_model": joblib.load("./nasm_model.pkl"),
    "symmetry_model": joblib.load("./symmetry_model.pkl")
}


@app.route('/')
def hello_world():
    return render_template('homepage.html')


@app.route('/testModel')
def test_model():
    return render_template('testModel.html')


@app.route("/predict", methods=["POST"])
def predict():
    # Ensure request contains JSON data
    data = request.get_json()
    if not data or "features" not in data:
        return jsonify({"error": "Invalid input data. Expected JSON with 'features'."}), 400

    features = np.array(data["features"]).reshape(1, -1)
    model_name = data.get("model", "baseline_model")

    # Ensure the selected model exists
    if model_name not in models:
        return jsonify({"error": f"Model '{model_name}' not found"}), 400

    # Make prediction
    prediction = models[model_name].predict(features)
    return jsonify({"expert_score": float(prediction[0])})


# Run the app
if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5001, debug=True)
