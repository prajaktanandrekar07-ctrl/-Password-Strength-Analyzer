from flask import Flask, render_template, request, jsonify
import re
import math
import secrets
import string

app = Flask(__name__)


def check_password(password):

    score = 0
    suggestions = []

    if len(password) >= 8:
        score += 1
    else:
        suggestions.append("Use at least 8 characters.")

    if re.search(r"[A-Z]", password):
        score += 1
    else:
        suggestions.append("Add an uppercase letter.")

    if re.search(r"[a-z]", password):
        score += 1
    else:
        suggestions.append("Add a lowercase letter.")

    if re.search(r"[0-9]", password):
        score += 1
    else:
        suggestions.append("Add a number.")

    if re.search(r"[^A-Za-z0-9]", password):
        score += 1
    else:
        suggestions.append("Add a special character.")

    if score <= 2:
        strength = "Weak"
    elif score <= 3:
        strength = "Medium"
    elif score == 4:
        strength = "Strong"
    else:
        strength = "Very Strong"

    return {
        "score": score,
        "strength": strength,
        "suggestions": suggestions
    }


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/check", methods=["POST"])
def check():

    data = request.get_json()
    password = data.get("password", "")

    if not isinstance(password, str):
        return jsonify({"error": "Invalid password"}), 400

    result = check_password(password)

    return jsonify(result)


@app.route("/generate")
def generate():

    characters = string.ascii_letters + string.digits + "!@#$%^&*"

    password = ''.join(
        secrets.choice(characters) for _ in range(16)
    )

    return jsonify({"password": password})


if __name__ == "__main__":
    app.run(debug=True)