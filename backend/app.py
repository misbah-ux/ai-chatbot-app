from flask import Flask, request, jsonify
from flask_cors import CORS
import google.generativeai as genai
import os
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
CORS(app)

genai.configure(api_key=os.getenv("GEMINI_API_KEY"))
model = genai.GenerativeModel("gemini-3.6-flash")

chat_session = model.start_chat(history=[])


@app.route("/")
def home():
    return "Misbah's AI Chatbot backend is running!"


@app.route("/chat", methods=["POST"])
def chat():
    data = request.get_json()
    user_message = data.get("message", "")

    if not user_message:
        return jsonify({"reply": "Please type a message."}), 400

    try:
        response = chat_session.send_message(user_message)
        bot_reply = response.text
    except Exception as e:
        bot_reply = "Sorry, I'm having trouble connecting right now. Please try again."
        print("Error:", e)

    return jsonify({"reply": bot_reply})


if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))
    app.run(host="0.0.0.0", port=port)