from flask import Flask, request, jsonify
from flask_cors import CORS
import json
import os
import uuid

app = Flask(__name__)
CORS(app, resources={r"/api/*": {"origins": "*"}})

DB_FILE = "local_db.json"

# Helper to load DB
def load_db() -> dict:
    if not os.path.exists(DB_FILE):
        return {"users": {}, "profiles": {}}
    try:
        with open(DB_FILE, "r") as f:
            data = json.load(f)
            if not isinstance(data, dict):
                return {"users": {}, "profiles": {}}
            if "users" not in data:
                data["users"] = {}
            if "profiles" not in data:
                data["profiles"] = {}
            return data
    except:
        return {"users": {}, "profiles": {}}

# Helper to save DB
def save_db(db: dict):
    with open(DB_FILE, "w") as f:
        json.dump(db, f, indent=4)

@app.route("/")
def home():
    return "Flask + Local JSON backend working ✅"

# ---------------- Signup ----------------
@app.route("/api/signup", methods=["POST"])
def signup():
    data = request.json or {}
    email = data.get("email")
    password = data.get("password")
    username = data.get("username")
    character = data.get("character")

    if not email or not password:
        return jsonify({"error": "Email and password are required"}), 400

    db = load_db()
    users = db["users"]
    profiles = db["profiles"]
    
    # Check if user exists
    if any(isinstance(u, dict) and u.get("email") == email for u in users.values()):
        return jsonify({"error": "Email already registered"}), 400

    user_id = str(uuid.uuid4())

    users[user_id] = {
        "id": user_id,
        "email": email,
        "password": password # Storing plaintext just for this local mock
    }

    profiles[user_id] = {
        "id": user_id,
        "email": email,
        "username": username,
        "character": character,
        "xp": 0,
        "level": 1,
        "streak": 1,
    }

    save_db(db)

    return jsonify({
        "message": "Signup successful",
        "user_id": user_id
    }), 200

# ---------------- Login ----------------
@app.route("/api/login", methods=["POST"])
def login():
    data = request.json or {}
    email = data.get("email")
    password = data.get("password")

    if not email or not password:
        return jsonify({"error": "Email and password required"}), 400

    db = load_db()
    users = db["users"]
    
    user_id = None
    for uid, user in users.items():
        if isinstance(user, dict) and user.get("email") == email and user.get("password") == password:
            user_id = uid
            break

    if not user_id:
        return jsonify({"error": "Invalid email or password"}), 400

    return jsonify({
        "message": "Login successful",
        "user_id": user_id
    }), 200

# ---------------- Get Profile ----------------
@app.route("/api/profile", methods=["GET"])
def profile():
    user_id = request.args.get("user_id")
    if not user_id:
        return jsonify({"error": "user_id is required"}), 400
    
    db = load_db()
    profiles = db["profiles"]
    profile = profiles.get(user_id) if isinstance(profiles, dict) else None
    
    if not profile:
        # Create default profile if not found
        default_profile = {
            "id": user_id,
            "email": "",
            "username": "Player",
            "character": "explorer",
            "xp": 0,
            "level": 1,
            "streak": 1,
        }
        if isinstance(profiles, dict):
            profiles[user_id] = default_profile
            save_db(db)
        return jsonify(default_profile), 200
        
    return jsonify(profile), 200

# ---------------- Add XP ----------------
@app.route("/api/addxp", methods=["POST", "OPTIONS"])
def add_xp():
    if request.method == "OPTIONS":
        return "", 200
    
    data = request.json or {}
    user_id = data.get("user_id")
    xp_delta = data.get("xp", 0)
    
    if not user_id:
        return jsonify({"error": "user_id is required"}), 400
    
    db = load_db()
    profiles = db["profiles"]
    
    if not isinstance(profiles, dict) or user_id not in profiles:
        return jsonify({"error": "Profile not found"}), 404
        
    profile = profiles[user_id]
    if not isinstance(profile, dict):
        return jsonify({"error": "Invalid profile format"}), 500
        
    current_xp = profile.get("xp", 0)
    new_xp = max(0, current_xp + xp_delta)
    new_level = (new_xp // 100) + 1
    
    profile["xp"] = new_xp
    profile["level"] = new_level
    save_db(db)

    return jsonify({"xp": new_xp, "level": new_level}), 200

# ---------------- Change Level ----------------
@app.route("/api/changeLevel", methods=["POST"])
def change_level():
    # Not properly using auth tokens in mock, expecting user_id in body
    data = request.json or {}
    user_id = data.get("user_id")
    
    if not user_id:
         return jsonify({"error": "user_id required for mock changeLevel"}), 400

    db = load_db()
    profiles = db.get("profiles", {})
    if not isinstance(profiles, dict) or user_id not in profiles:
        return jsonify({"error": "Profile not found"}), 404
        
    profile = profiles[user_id]
    if not isinstance(profile, dict):
         return jsonify({"error": "Profile invalid format"}), 500
         
    current_level = profile.get("level", 1)
    new_level = current_level + 1
    
    profile["level"] = new_level
    save_db(db)

    return jsonify({"level": new_level}), 200

# ---------------- Leaderboard ----------------
@app.route("/api/leaderboard", methods=["GET"])
def leaderboard():
    db = load_db()
    
    # Sort profiles by XP descending
    profiles_dict = db.get("profiles", {})
    if not isinstance(profiles_dict, dict):
        profiles_dict = {}
        
    profiles = list(profiles_dict.values())
    profiles.sort(key=lambda x: x.get("xp", 0) if isinstance(x, dict) else 0, reverse=True)
    
    # Take top 10 safely
    top_profiles = []
    for i in range(min(10, len(profiles))):
        top_profiles.append(profiles[i])
    
    leaderboard_data = []
    for index, profile in enumerate(top_profiles, start=1):
        if not isinstance(profile, dict):
            continue
        leaderboard_data.append({
            "position": index,
            "username": profile.get("username", "Unknown"),
            "xp": profile.get("xp", 0),
            "level": profile.get("level", 1)
        })
    
    return jsonify(leaderboard_data), 200

if __name__ == "__main__":
    app.run(debug=True, host='0.0.0.0')