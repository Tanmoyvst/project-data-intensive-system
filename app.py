from flask import Flask, render_template, request, jsonify
from flask_cors import CORS 
import numpy as np


app = Flask(__name__)
CORS(app)

#trained model
#model = joblib.load("model.pkl")

@app.route('/')
def hello_world():  # put application's code here
    return render_template('homepage.html')

@app.route('/testModel')
def test_model():
    return render_template('testModel.html')

@app.route("/predict", methods=["POST"])
def predict():
    data = request.get_json()
    features = np.array(data["features"]).reshape(1, -1)
    #prediction = model.predict(features)
    #return jsonify({"expert_score": float(prediction[0])})

    #just for testing the dummy api
    return jsonify({"expert_score": 85.3})


#if __name__ == '__main__':
#    app.run()

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5001, debug=True)
