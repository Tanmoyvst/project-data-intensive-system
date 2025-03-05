import joblib
from flask import Flask, render_template, request, jsonify
from flask_cors import CORS 
import numpy as np
import pandas as pd


app = Flask(__name__)
CORS(app)

#trained model
#model = joblib.load("baseline_model.pkl")
models = {
    "baseline_model": joblib.load("baseline_model_modified.pkl"),
    "feature_selected_model": joblib.load("feature_selected_model.pkl"),
    "linear_regression_model": joblib.load("linear_regression_model.pkl"),
    "nasm_model": joblib.load("nasm_model.pkl"),
    "symmetry_model": joblib.load("symmetry_model.pkl")
}

###############################################################
#Load classification model for weakest link detection
#classification_model = joblib.load("classification_model.pkl")
###############################################################

@app.route('/')
def hello_world():
    return render_template('homepage.html')

@app.route('/testModel')
def test_model():
    return render_template('testModel.html')

@app.route("/predict", methods=["POST"])
def predict():
    data = request.get_json()

    if not data or "features" not in data:
        return jsonify({"error": "Invalid input data. Expected JSON with 'features'."}), 400

    features = np.array(data["features"]).reshape(1, -1)
    print(features)
    # model_name = data.get("model", "baseline_model")
    #
    # # Load Updated Model and Scaler
    baseline_model = joblib.load("baseline_model_final.pkl")
    # scaler = joblib.load("scaler_modified.pkl")
    #
    # # Apply Scaling
    # features_scaled = scaler.transform(features)
    #
    # # Make Prediction
    prediction = baseline_model.predict(features)
    #
    return jsonify({
        "status": "success",
        "message": "Analysis complete",
        "expert_score": float(prediction[0])/100000000000000
        })

    #just for testing the dummy api
    #return jsonify({"expert_score": 85.3})

#########################################################################################
#Start classify weakest end point

#@app.route("/classify", methods=["POST"])
#def classify():
#    """Classify weakest link based on 38 predictors"""
#    data = request.get_json()
#    features = np.array(data["features"]).reshape(1, -1)  # Ensure input is 38 values
#
#    if len(features[0]) != 38:
#        return jsonify({"error": "Invalid input, expected 38 features"}), 400
#
#    classification = classification_model.predict(features)
#   return jsonify({"weakest_link": int(classification[0])})

#End classify weakest end point
#########################################################################################

#if __name__ == '__main__':
#    app.run()

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5001, debug=True)
