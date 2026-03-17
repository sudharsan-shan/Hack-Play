# Code Quest: Interactive Programming Adventure

Code Quest is a gamified learning platform designed to teach programming through interactive modules, games, and challenges. Master languages like Python, Java, C++, and Web Development while earning XP, leveling up, and competing on global leaderboards.

---

## 🚀 Quick Start

### 1. Prerequisites
- **Node.js 18+** & **npm**
- **Python 3.8+**

### 2. Run the Full Stack
- **Backend (Flask)**:
  ```bash
  cd backend
  python -m venv venv
  .\venv\Scripts\activate # Windows
  pip install -r requirements.txt
  python app.py
  ```
- **Frontend (Next.js)**:
  ```bash
  npm install
  npm run dev
  ```

---

## 🏗️ Project Structure

```text
gaming-edu/
├── backend/                        # Flask REST API Backend
│   ├── app.py                      # Main entry point (CORS, Auth, XP, Leaderboard)
│   ├── local_db.json               # Persistent storage for users and profiles
│   ├── requirements.txt            # Python dependencies (Flask, Flask-CORS)
│   ├── test_progress_circle.py     # Script to test CircularProgress logic
│   └── test_xp_sync.py             # Script to test API XP synchronization
├── learn/                          # Next.js Frontend (Root)
│   ├── app/                        # App Router Pages
│   │   ├── boss/                   # Boss Level experience
│   │   ├── code-editor/            # Sandbox code editor
│   │   ├── dashboard/              # Main User Dashboard & Map
│   │   ├── feedback/               # User feedback system
│   │   ├── leaderboard/            # Global rankings page
│   │   ├── level/                  # Dynamic level routing
│   │   ├── levels/                 # Level-specific layout/logic
│   │   ├── login/                  # Authentication (Sign In)
│   │   ├── tech-news/              # Tech news aggregation
│   │   ├── globals.css             # Main styling & animations
│   │   ├── layout.tsx              # Root layout & theme
│   │   └── page.tsx                # Welcome page & Signup
│   ├── components/                 # Reusable React Components
│   │   ├── dashboard/              # Dashboard-specific UI
│   │   │   ├── CircularProgress.tsx
│   │   │   ├── LearningProgress.tsx
│   │   │   ├── MiniLeaderboard.tsx
│   │   │   ├── PlayerInfo.tsx
│   │   │   ├── ProgressBar.tsx
│   │   │   └── TechNews.tsx
│   │   ├── BossNode.tsx            # Module boss battle component
│   │   ├── CodeEditorSimulator.tsx # Integrated code execution UI
│   │   ├── CodeHangman.tsx         # Educational hangman game
│   │   ├── FeedbackModal.tsx       # Content feedback UI
│   │   ├── FixTheBug.tsx           # Bug-fixing challenge UI
│   │   ├── HangmanFigure.tsx       # SVG visualization for hangman
│   │   ├── Level1.tsx...Level4.tsx # Specific lesson content
│   │   ├── MapNode.tsx             # Nodes for the progression map
│   │   ├── Navbar.tsx              # Site-wide navigation
│   │   ├── OOPHangman.tsx          # Object-Oriented specialized game
│   │   ├── PathLine.tsx            # Connective lines between map nodes
│   │   ├── PythonLogicGame.tsx     # Logic-focused mini-game
│   │   └── TechNewsList.tsx        # News feed display component
│   ├── lib/                        # Core Logic & Utilities
│   │   ├── api.ts                  # Backend communication layer
│   │   ├── levelCompletion.ts      # XP calculation & level progress
│   │   ├── moduleConfig.ts         # Curriculum & module definitions
│   │   ├── newsApi.ts              # News fetching service
│   │   └── streak.ts               # Daily streak management logic
```

---

## 🎮 Core Functionalities

### 1. Gamified Progression
- **XP System**: Earn XP by completing levels and challenges.
- **Leveling**: Automatically level up every 100 XP (`Level = (XP / 100) + 1`).
- **Streaks**: Daily login streaks to encourage consistent learning.
- **Characters**: Choose from 4 unique avatars (Explorer, Strategist, Dreamer, Realist).

### 2. Interactive Curriculum
Defined in `lib/moduleConfig.ts`, the curriculum spans 6 major modules:
1.  **Intro to Programming**: Logic, variables, loops.
2.  **Web Development**: HTML, CSS, DOM.
3.  **Python Mastery**: Syntax, lists, functions.
4.  **Java & OOP**: Classes, inheritance, polymorphism.
5.  **C & C++**: Pointers, memory management.
6.  **DSA**: Algorithms, Big O, Trees/Graphs.

### 3. Interactive Games
- **Fix The Bug**: Spot and correct syntax/logic errors.
- **Code Hangman**: Terminal-styled word guessing game for programming terms.
- **Boss Nodes**: Special terminal-style challenges at the end of modules.

---

## 🔌 API Architecture (Flask)

The backend exposes the following REST endpoints:
- `POST /api/signup`: Register new users.
- `POST /api/login`: Authenticate existing users.
- `GET /api/profile`: Fetch XP, Level, and character info.
- `POST /api/addxp`: Update user progress.
- `GET /api/leaderboard`: Fetch top 10 players based on XP.

Data is stored locally in `local_db.json` for easy portability and mock testing.

---

## 🛠️ Recreating from Scratch

To rebuild this project:
1.  **Initialize Backend**: Set up a Flask server with CORS support. Implement a JSON load/save mechanism for `local_db.json`. Create auth and XP routes.
2.  **Initialize Frontend**: Create a Next.js app with Tailwind CSS. Set up the `moduleConfig.ts` to define your sequence of levels.
3.  **Build Authentication**: Implement `localStorage` based auth flow on the frontend, syncing with the `/signup` and `/login` endpoints.
4.  **Create the Dashboard**: Build a "Map" UI using the modules defined in the config. Render `MapNode` components that change state (locked/unlocked) based on user level.
5.  **Develop Level UI**: Create an interactive lesson container that loads different game components (FixTheBug, CodeHangman) based on the specific level's requirements.
6.  **Integrate Leaderboard**: Fetch the top players from the backend and display them in a rankings table.
