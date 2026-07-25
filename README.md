# 🎯 AI Career Advisor

> **Full-Stack Multi-Agent AI Career Guidance & Interactive Skill Development Platform**

[![React](https://img.shields.io/badge/React-18-blue.svg)](https://react.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-20+-green.svg)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-brightgreen.svg)](https://www.mongodb.com/atlas)
[![Docker](https://img.shields.io/badge/Docker-Ready-2496ED.svg)](https://www.docker.com/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

---

## 🌟 Overview

**AI Career Advisor** is an intelligent, multi-agent career development platform designed to empower professionals and software developers in planning their career trajectory, identifying skill gaps, tracking job applications, and receiving real-time AI career coaching.

Built with a modern **React (Vite)** frontend, an **Express.js** backend, **MongoDB Atlas** cloud storage, and **OpenRouter AI Multi-Agent Orchestration**, this platform offers live HMR, complete Docker containerization, and instant demo data seeding for presentations.

---

## ✨ Key Features

### 🤖 Multi-Agent AI System
- **Career Advisor Agent**: Provides tailored career progression paths and industry transition strategies.
- **Skill Analyzer Agent**: Identifies skill gaps and calculates personalized Career Readiness Scores (0–100%).
- **Job Matcher Agent**: Integrates with real-time job APIs (Arbeitnow 100% Free API) to match relevant open roles.
- **Learning Advisor Agent**: Recommends curated learning roadmaps and course suggestions.
- **Interactive AI Chat**: Real-time conversational AI coach powered by OpenRouter LLM models.

### 📊 Progress & Skill Tracking
- **Interactive Skill Dashboard**: Dynamic proficiency charts rendered with Recharts.
- **Historical Growth Analytics**: 30-day skill progress tracking and history timeline.
- **Goal Management**: SMART goal setting with milestones, deadline alerts, and progress bars.

### 💼 Job Application Management
- **Kanban & Status Tracker**: Manage job statuses (`Saved`, `Applied`, `Interview`, `Offer`, `Rejected`, `Accepted`).
- **Interview & Reminder Log**: Track phone/technical interviews, recruiter contact info, and salary offers.

### 🐳 Full Docker & Dev Hot Reload
- **Containerized Architecture**: Single command setup for Frontend (Nginx/Vite), Backend (Express), and Database.
- **Live Development Hot Reload**: Bind mounts with `CHOKIDAR` polling for instantaneous HMR on macOS/Linux/Windows.

---

## 🛠️ Tech Stack

| Domain | Technologies |
| :--- | :--- |
| **Frontend** | React 18, Vite, React Router 7, Framer Motion, Recharts, Lucide Icons, Tailwind CSS |
| **Backend** | Node.js 20, Express.js, Mongoose ODM, JWT Authentication, Bcrypt |
| **Database** | MongoDB Atlas Cloud Database |
| **AI Integration** | OpenRouter API (`nvidia/nemotron-3-super-120b-a12b:free`, Gemini) |
| **Job Market API** | Arbeitnow Free Job Board API (No API Key Required) |
| **DevOps & Containers** | Docker, Docker Compose, Nginx |

---

## ⚡ Quick Start with Docker (Recommended)

### 1. Prerequisites
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) installed & running.

### 2. Clone the Repository
```bash
git clone https://github.com/Pusri27/AiCareerAdvisor.git
cd AiCareerAdvisor
```

### 3. Setup Environment Variables
Configure `server/.env`:
```env
PORT=5001
MONGODB_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_jwt_secret_key
OPENROUTER_API_KEY=your_openrouter_api_key
OPENROUTER_MODEL=nvidia/nemotron-3-super-120b-a12b:free
```

Configure `client/.env`:
```env
VITE_API_URL=http://localhost:5001/api
```

### 4. Launch Containers
```bash
docker compose up --build -d
```

#### 🌐 Access URLs:
- **Frontend Application**: [http://localhost:3000](http://localhost:3000)
- **Backend API Server**: [http://localhost:5001](http://localhost:5001)

---

## 💻 Local Development (Without Docker)

### 1. Install Dependencies
```bash
# Install root, server, and client dependencies
npm run install:all
```

### 2. Seed Presentation Demo Account
To quickly populate rich demo data (skills, goals, job applications, AI chat history) for presentation:
```bash
cd server
node seed-presentation.js
```

### 3. Run Development Server
```bash
npm run dev
```

---

## 📊 Presentation Account Credentials

For live demos and testing, you can use the pre-configured presentation account:

- 📧 **Email**: `shark@animal.com`
- 🔑 **Password**: `Shark123`
- 👤 **Role Profile**: Full-Stack Engineer → Lead AI Architect
- 📈 **Pre-populated Data**: 8 Skills, Career Score 88/100, 4 Job Tracker entries (Interview & Offer stages), 3 Active Goals, and full AI Chat history.

---

## 📁 Project Structure

```
AiCareerAdvisor/
├── client/                   # React Vite Frontend Application
│   ├── src/
│   │   ├── components/      # UI components & Layouts
│   │   ├── hooks/           # Custom React hooks (useAgent, useAuth)
│   │   ├── pages/           # Pages (Dashboard, AIChat, Skills, Jobs)
│   │   └── services/        # Axios API client
│   ├── Dockerfile.dev       # Development Docker container
│   ├── Dockerfile           # Production Nginx container
│   └── nginx.conf           # Nginx reverse proxy configuration
│
├── server/                  # Express.js Backend API
│   ├── config/              # MongoDB connection setup
│   ├── middleware/          # JWT auth & security rate-limiting
│   ├── models/              # Mongoose database schemas
│   ├── routes/              # Express API endpoints
│   ├── services/            # OpenRouter AI & Arbeitnow Job Search services
│   ├── seed-presentation.js # Presentation seed script
│   └── Dockerfile.dev       # Development Docker container
│
├── docker-compose.yml       # Docker Compose multi-service setup
└── README.md                # Project documentation
```

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!  
Feel free to open an issue or submit a pull request on GitHub.

---

## 📝 License

This project is licensed under the [MIT License](LICENSE).

---

⭐ **Star this repository if you find it helpful!**
