from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route("/chat", methods=["POST"])
def chat():
    data = request.json
    user_text = data.get("message", "")
    # Return the text prefixed with "REPLY"
    return jsonify({"reply": "REPLY " + user_text})

if __name__ == "__main__":
    app.run(port=5000)
