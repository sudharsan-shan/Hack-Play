# Code Quest: Flask Backend

This directory contains the Python Flask REST API for the Code Quest application. It manages user authentication, profile data, XP progression, and the global leaderboard.

## 🚀 Backend Quick Start

1.  **Navigate to backend**: `cd backend`
2.  **Environment**: `python -m venv venv` and activate it.
3.  **Install**: `pip install -r requirements.txt`
4.  **Run**: `python app.py` (Server starts on `http://127.0.0.1:5000`)

## 📊 Data Storage

The backend uses a local JSON database:
- **File**: `local_db.json`
- **Structure**:
  ```json
  {
    "users": { "user_id": { "id", "email", "password" } },
    "profiles": { "user_id": { "id", "username", "xp", "level", "character", "streak" } }
  }
  ```

## 🔌 API Endpoints

| Endpoint | Method | Description |
| :--- | :--- | :--- |
| `/api/signup` | `POST` | Register a new user and profile. |
| `/api/login` | `POST` | Authenticate user credentials. |
| `/api/profile` | `GET` | Retrieve user stats (xp, level, etc). |
| `/api/addxp` | `POST` | Add XP to a user profile. |
| `/api/leaderboard` | `GET` | Get top 10 players sorted by XP. |

## 🧪 Testing

Standalone testing scripts are available:
- `test_progress_circle.py`: Validates UI/progress logic.
- `test_xp_sync.py`: Validates XP update sync between front and back.
