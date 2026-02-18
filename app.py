from flask import Flask, render_template, jsonify, request
import random
from datetime import datetime
app = Flask(__name__)

# Mock gold rate generator
def get_gold_rate(region):
    base_rates = {
        "india": 6200,
        "usa": 75,
        "uae": 280
    }
    base = base_rates.get(region, 6200)
    return round(base + random.uniform(-50, 50), 2)

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/gold_rate")
def gold_rate():
    region = request.args.get("region", "india")
    rate = get_gold_rate(region)

    history = [rate - random.randint(0, 200) for _ in range(7)]
    prediction = rate + random.randint(20, 120)

    return jsonify({
        "rate": rate,
        "history": history,
        "prediction": prediction,
        "time": datetime.now().strftime("%d-%m-%Y %H:%M:%S")
    })

if __name__ == "__main__":
    app.run(debug=True)