# 🌌 IDENTITY³  
### Immersive 3D Personal Portfolio Experience

> A cinematic, anti-gravity inspired personal website built with modern web technologies.  
> Designed to deliver a high-impact interactive experience for recruiters and collaborators.

---

## 🚀 Live Demo

🔗 https://your-domain.com  
🔗https://identity3-nine.vercel.app

---

## ✨ Overview

IDENTITY³ is a high-graphical, 3D immersive portfolio web application featuring:

- 🎮 Interactive 3D landing universe
- 🌠 Anti-gravity inspired physics UI
- 🧠 Smooth transitions between sections
- 📚 Education timeline visualization
- 📄 Interactive resume viewer
- 🧩 3D animated project showcase
- 📬 Backend-powered contact system
- 🔐 Admin dashboard (secure)

This project demonstrates advanced frontend engineering, backend architecture, and full deployment workflow.

---

# 🏗 Tech Stack

## 🎨 Frontend

- React + Vite
- TypeScript
- Tailwind CSS
- Three.js
- React Three Fiber
- GSAP
- Framer Motion
- WebGL Shaders (GLSL)

---

## ⚙️ Backend

- FastAPI
- PostgreSQL
- SQLAlchemy
- Pydantic
- JWT Authentication
- Redis (optional caching)

---

## ☁️ Deployment

- Frontend: Vercel
- Backend: Railway / Render / AWS
- Database: PostgreSQL (Neon / AWS RDS)
- CI/CD: GitHub Actions
- Monitoring: Sentry

---

# 🧠 Architecture

```
Frontend (React + Three.js)
        ↓
REST API (FastAPI)
        ↓
PostgreSQL Database
        ↓
Cloud Hosting + CDN
```

---

# 📂 Project Structure

```
identity3/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── scenes/
│   │   ├── animations/
│   │   ├── shaders/
│   │   ├── pages/
│   │   └── App.tsx
│   └── vite.config.ts
│
├── backend/
│   ├── app/
│   │   ├── models/
│   │   ├── schemas/
│   │   ├── routers/
│   │   ├── services/
│   │   └── main.py
│   ├── requirements.txt
│   └── Dockerfile
│
├── docker-compose.yml
└── README.md
```

---

# ⚡ Features

## 🎮 3D Landing Scene
- Floating name animation
- Particle background
- Physics interactions
- Camera transitions

## 🎓 Education Timeline
- Interactive 3D timeline
- Animated year expansion
- Hover effects

## 📄 Resume Section
- Dynamic resume viewer
- Downloadable PDF
- Animated content reveal

## 🧩 Projects Showcase
- 3D hover cards
- Live demo links
- GitHub integration
- Modal preview animations

## 📬 Contact System
- Backend-powered message storage
- Real-time validation
- Admin message viewer

---

# 🔐 Security

- JWT authentication
- Password hashing
- Input validation
- CORS protection
- Rate limiting

---

# 🛠 Installation

## 1️⃣ Clone Repository

```bash
git clone https://github.com/Asil789359/identity3.git
cd identity3
```

---

## 2️⃣ Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

---

## 3️⃣ Backend Setup

```bash
cd backend
python -m venv venv
source venv/bin/activate   # Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

---

## 4️⃣ Environment Variables

Create `.env` in backend:

```
DATABASE_URL=postgresql://user:password@localhost:5432/identity3
SECRET_KEY=your_secret_key
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

---

# 🐳 Docker Setup

```bash
docker-compose up --build
```

---

# 🚀 Deployment

### Frontend
- Connect GitHub to Vercel
- Enable auto deploy on push

### Backend
- Deploy via Railway / Render
- Add environment variables
- Connect to production database

---

# 📊 Future Improvements

- AI chatbot assistant
- Voice-based intro
- 3D globe of skills
- Admin CMS dashboard
- Analytics dashboard
- Performance optimization for mobile

---

# 🧑‍💻 Author

Asil  
Full-Stack Engineer | System Design Enthusiast | 3D Web Developer

---

# 📜 License

MIT License

---

# 💎 Why This Project Matters

IDENTITY³ is not just a portfolio.

It demonstrates:

- Advanced UI/UX engineering
- Real-time 3D graphics
- Scalable backend architecture
- Production-grade deployment workflow
- DevOps integration
- Performance optimization

Built to stand out in FAANG-level interviews.

---

⭐ If you like this project, consider starring the repository.
