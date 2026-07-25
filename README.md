# 🎯 AI Career Advisor Agent

> **Full-Stack Multi-Agent AI Career Guidance & Skill Development Platform**

[![React](https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6.0-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Node.js](https://img.shields.io/badge/Node.js-20+-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-4.21-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/atlas)
[![Docker](https://img.shields.io/badge/Docker-Ready-2496ED?style=for-the-badge&logo=docker&logoColor=white)](https://www.docker.com/)
[![Vercel](https://img.shields.io/badge/Vercel-Deployed-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](LICENSE)

---

## 🌟 Overview

**AI Career Advisor** is an enterprise-ready, full-stack multi-agent AI platform built to help software engineers, IT professionals, and job seekers strategically plan their career growth, analyze skill gaps, discover real-time matching jobs, and receive 24/7 AI-driven career mentorship.

Powered by **OpenRouter LLMs**, **React 18 (Vite)**, **Express.js**, and **MongoDB Atlas**, the platform features specialized AI agents, interactive analytical dashboards, job application status tracking, and automated presentation demo data seeding.

---

## 🤖 Multi-Agent AI System Architecture

The core system delegates complex career management tasks to specialized AI agents:

| Agent | Responsibility | Key Features |
| :--- | :--- | :--- |
| **🧠 Career Advisor Agent** | Career Pathing & Transitions | Analyzes current experience and targets future roles with structured 30/60/90-day action plans. |
| **⚡ Skill Analyzer Agent** | Gap Analysis & Readiness Scoring | Computes a real-time **Career Readiness Score (0–100%)**, highlighting missing skills and competencies. |
| **💼 Job Matcher Agent** | Real-time Job Matching | Connects with free job market APIs (Arbeitnow & JSearch) to find relevant job openings. |
| **📚 Learning Advisor Agent** | Personal Development | Recommends targeted online courses, certifications, and project ideas to bridge skill gaps. |
| **💬 Interactive AI Coach** | Conversational Mentorship | Live chat assistant backed by OpenRouter LLMs for interview prep, salary negotiation, and resume tips. |

---

## ✨ Key Features

- **📊 Dynamic Analytics Dashboard**: Visualizes career readiness, skill proficiency metrics, active goals, and job application velocity using **Recharts**.
- **🎯 SMART Goal Tracker**: Set goals, assign target dates, track progress indicators, and break down milestones.
- **💼 Job Application Kanban Board**: Manage end-to-end job pipelines through stages: `Saved`, `Applied`, `Interview`, `Offer`, `Rejected`, `Accepted`.
- **🔍 Real-Time Job Discovery**: Search global job listings integrated directly with live job APIs (no key required).
- **🚀 One-Click Presentation Seeding**: Instant database population script (`seed-presentation.js`) with realistic developer profiles and application history for effortless product demonstrations.
- **🐳 Containerized & Cloud Ready**: Complete Docker Compose setup with bind-mount hot-reloading for local dev and optimized Vercel production deployment configs.

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: React 18, Vite 6
- **Routing**: React Router 7
- **Styling**: Tailwind CSS, Framer Motion (Animations), Lucide React (Icons)
- **Data Visualization**: Recharts
- **PDF Export**: html2canvas, jsPDF

### Backend
- **Runtime**: Node.js 20+, Express.js 4
- **Database & ODM**: MongoDB Atlas, Mongoose ODM
- **Authentication & Security**: JSON Web Tokens (JWT), BcryptJS, Helmet, Express Rate Limit
- **AI Service**: OpenRouter API Integration (Gemini, Nemotron, MiMo Flash)
- **Job API Integration**: Arbeitnow Free API & JSearch RapidAPI

### DevOps & Deployment
- **Containerization**: Docker, Docker Compose, Nginx
- **Hosting**: Vercel (Client & Server)

---

## 📁 Project Structure

```
AiCareerAdvisor/
├── client/                   # Frontend React + Vite Application
│   ├── src/
│   │   ├── components/      # UI components (Kanban, Skill Matrix, Goal Card)
│   │   ├── context/         # Auth & Application State
│   │   ├── hooks/           # Custom React hooks (useAgent, useAuth)
│   │   ├── pages/           # Views (Dashboard, AIChat, Skills, Jobs, ApplicationTracker)
│   │   └── services/        # Axios API Client & Endpoints
│   ├── Dockerfile.dev       # Development Container Setup
│   ├── Dockerfile           # Multi-stage Nginx Production Build
│   └── nginx.conf           # Production Reverse Proxy Setup
│
├── server/                  # Backend Express.js API Engine
│   ├── config/              # MongoDB Connection & Configurations
│   ├── middleware/          # Auth Guard, Rate Limiting, Error Handler
│   ├── models/              # Mongoose Schemas (User, Skill, Goal, JobApplication)
│   ├── routes/              # Express API Routes (/auth, /skills, /goals, /agent, /jobs)
│   ├── services/            # OpenRouter AI Multi-Agent & Job API Integrations
│   ├── seed-presentation.js # Presentation Demo Data Generator
│   └── Dockerfile.dev       # Backend Development Container
│
├── DEPLOYMENT.md            # Detailed Vercel Deployment Instructions
├── docker-compose.yml       # Docker Multi-Container Configuration
└── package.json             # Root Scripts & Monorepo Controls
```

---

## ⚡ Quick Start Guide

### 1. Prerequisites
- **Node.js**: `v20.x` or higher
- **npm**: `v9.x` or higher
- **MongoDB Atlas** database connection string
- **Docker Desktop** *(Optional, for containerized execution)*

---

### Option A: Running with Docker (Recommended)

```bash
# 1. Clone the repository
git clone https://github.com/Pusri27/AiCareerAdvisor.git
cd AiCareerAdvisor

# 2. Create environment files
# Copy server environment variables
cp server/.env.example server/.env

# 3. Spin up services
docker compose up --build -d
```

Access endpoints:
- **Frontend App**: [http://localhost:3000](http://localhost:3000)
- **Backend API**: [http://localhost:5001/api](http://localhost:5001/api)

---

### Option B: Local Development (Without Docker)

#### 1. Install Dependencies
```bash
# Install root, server, and client packages in one command
npm run install:all
```

#### 2. Environment Configuration

Create `server/.env`:
```env
PORT=5001
MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/career-advisor?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_jwt_key
OPENROUTER_API_KEY=sk-or-v1-your-openrouter-key
OPENROUTER_MODEL_CHAT=xiaomi/mimo-v2-flash:free
OPENROUTER_MODEL_JSON=openai/gpt-3.5-turbo
```

Create `client/.env`:
```env
VITE_API_URL=http://localhost:5001/api
```

#### 3. Seed Presentation Demo Account (Optional)
Populate rich sample data (skills, goals, applications, AI chat history) for testing:
```bash
cd server
node seed-presentation.js
```

#### 4. Run Development Servers
```bash
# Run both client and server concurrently from root
npm run dev
```

---

## 🔑 Demo Account Credentials

For instant access and live demonstrations, use the pre-configured demo user:

- 📧 **Email**: `shark@animal.com`
- 🔑 **Password**: `Shark123`
- 🎯 **Profile**: Full-Stack Engineer targetting Lead AI Architect
- 📈 **Includes**: 8 Core Skills, 88% Readiness Score, 4 Kanban Applications, 3 Active Goals, and full AI Chat history.

---

## 📡 API Overview

| Endpoint Group | Base Route | Description |
| :--- | :--- | :--- |
| **Auth** | `/api/auth` | Register, login, current user verification (`/me`) |
| **Skills** | `/api/skills` | Manage skills, updates, historical logs, readiness scores |
| **Goals** | `/api/goals` | SMART goal creation, milestone progress updates |
| **Applications** | `/api/applications` | Job tracker CRUD & stage status updates |
| **AI Agent** | `/api/agent` | Trigger Career, Skill, Learning agents & AI chat coach |
| **Job Market** | `/api/jobs` | Real-time external job listings search |

---

## 🚀 Cloud Deployment

The repository includes complete configurations for deployment on **Vercel**:
- Refer to [DEPLOYMENT.md](file:///Users/pusri/Documents/Ai_Carrer_Advisor/DEPLOYMENT.md) for step-by-step guidance on deploying client and server independently.

---

## 🤝 Contributing

Contributions, issues, and feature requests are always welcome!
1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git checkout -b feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

Distributed under the **MIT License**. See `LICENSE` for details.

---

<p center>
  Made with ❤️ by <b>Pusri</b> • If you find this project useful, please consider giving it a ⭐!
</p>
